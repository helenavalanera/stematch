import { useEffect, useMemo, useState } from 'react';
import {
  AnswerType,
  CIRCLE_ORDER,
  CircleId,
  SWIPE_CARDS,
} from './data/stematchData';
import { Header } from './components/Header';
import { TimelineSection } from './components/TimelineSection';
import { InvitationSection } from './components/InvitationSection';
import { MatchDeckSection } from './components/MatchDeckSection';
import { MatchSection } from './components/MatchSection';
import {
  OpportunitiesSection,
  OpportunityCircleFilter,
  OpportunityKindFilter,
  OpportunityMomentFilter,
} from './components/OpportunitiesSection';
import {
  CommunitiesSection,
  CommunityFilter,
} from './components/CommunitiesSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'stematch_circles_v2';

interface StoredState {
  answers: Record<string, AnswerType>;
  history: string[];
  currentIndex: number;
  savedCommunityIds: string[];
  savedOpportunityIds: string[];
  selectedStepIds: string[];
}

const DEFAULT_STATE: StoredState = {
  answers: {},
  history: [],
  currentIndex: 0,
  savedCommunityIds: [],
  savedOpportunityIds: [],
  selectedStepIds: [],
};

function loadInitialState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const answers =
      parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {};
    const history = Array.isArray(parsed.history) ? parsed.history : [];
    const currentIndex =
      typeof parsed.currentIndex === 'number'
        ? Math.max(0, Math.min(SWIPE_CARDS.length, parsed.currentIndex))
        : 0;
    const savedCommunityIds = Array.isArray(parsed.savedCommunityIds)
      ? parsed.savedCommunityIds
      : [];
    const savedOpportunityIds = Array.isArray(parsed.savedOpportunityIds)
      ? parsed.savedOpportunityIds
      : [];
    const selectedStepIds = Array.isArray(parsed.selectedStepIds)
      ? parsed.selectedStepIds
      : [];
    return {
      answers,
      history,
      currentIndex,
      savedCommunityIds,
      savedOpportunityIds,
      selectedStepIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function computePrimaryCircle(answers: Record<string, AnswerType>): CircleId | null {
  const affinity: Record<CircleId, number> = {
    ada: 0,
    katherine: 0,
    enedina: 0,
    bertha: 0,
  };
  const alreadyCount: Record<CircleId, number> = {
    ada: 0,
    katherine: 0,
    enedina: 0,
    bertha: 0,
  };

  let hasAnyConnection = false;
  for (const card of SWIPE_CARDS) {
    const response = answers[card.id];
    if (response === 'already') {
      affinity[card.circleId] += 2;
      alreadyCount[card.circleId] += 1;
      hasAnyConnection = true;
    } else if (response === 'explore') {
      affinity[card.circleId] += 1;
      hasAnyConnection = true;
    }
  }

  if (!hasAnyConnection) return null;

  let winner: CircleId = CIRCLE_ORDER[0];
  for (const candidate of CIRCLE_ORDER) {
    if (
      affinity[candidate] > affinity[winner] ||
      (affinity[candidate] === affinity[winner] &&
        alreadyCount[candidate] > alreadyCount[winner])
    ) {
      winner = candidate;
    }
  }
  return winner;
}

export default function App() {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [selectedFocusCircle, setSelectedFocusCircle] = useState<CircleId | null>(null);
  const [communityFilter, setCommunityFilter] = useState<CommunityFilter>('all');
  const [oppCircleFilter, setOppCircleFilter] =
    useState<OpportunityCircleFilter>('all');
  const [oppKindFilter, setOppKindFilter] = useState<OpportunityKindFilter>('all');
  const [oppMomentFilter, setOppMomentFilter] =
    useState<OpportunityMomentFilter>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [state]);

  const primaryCircleId = useMemo(
    () => computePrimaryCircle(state.answers),
    [state.answers]
  );

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAnswer = (cardId: string, answer: AnswerType) => {
    const nextAnswers = { ...state.answers, [cardId]: answer };
    const nextIndex = Math.min(SWIPE_CARDS.length, state.currentIndex + 1);
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [cardId]: answer },
      history: [...prev.history, cardId],
      currentIndex: Math.min(SWIPE_CARDS.length, prev.currentIndex + 1),
    }));
    if (nextIndex === SWIPE_CARDS.length) {
      const matched = computePrimaryCircle(nextAnswers);
      if (matched) {
        setCommunityFilter(matched);
        setOppCircleFilter(matched);
      }
    }
  };

  const handleUndo = () => {
    setState((prev) => {
      if (prev.history.length === 0) return prev;
      const newHistory = prev.history.slice(0, -1);
      const removedId = prev.history[prev.history.length - 1];
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[removedId];
      return {
        ...prev,
        answers: nextAnswers,
        history: newHistory,
        currentIndex: Math.max(0, prev.currentIndex - 1),
      };
    });
  };

  const handleResetDeck = () => {
    setState((prev) => ({
      ...prev,
      answers: {},
      history: [],
      currentIndex: 0,
    }));
    setSelectedFocusCircle(null);
    setCommunityFilter('all');
    setOppCircleFilter('all');
    scrollToSection('swipe');
  };

  const handleToggleSaveCommunity = (communityId: string) => {
    setState((prev) => {
      const exists = prev.savedCommunityIds.includes(communityId);
      return {
        ...prev,
        savedCommunityIds: exists
          ? prev.savedCommunityIds.filter((id) => id !== communityId)
          : [...prev.savedCommunityIds, communityId],
      };
    });
  };

  const handleToggleSaveOpportunity = (opportunityId: string) => {
    setState((prev) => {
      const exists = prev.savedOpportunityIds.includes(opportunityId);
      return {
        ...prev,
        savedOpportunityIds: exists
          ? prev.savedOpportunityIds.filter((id) => id !== opportunityId)
          : [...prev.savedOpportunityIds, opportunityId],
      };
    });
  };

  const handleToggleStep = (stepId: string) => {
    setState((prev) => {
      const exists = prev.selectedStepIds.includes(stepId);
      return {
        ...prev,
        selectedStepIds: exists
          ? prev.selectedStepIds.filter((id) => id !== stepId)
          : [...prev.selectedStepIds, stepId],
      };
    });
  };

  const handleSelectFocusCircle = (circleId: CircleId) => {
    setSelectedFocusCircle(circleId);
    scrollToSection('match');
  };

  const handleExploreCommunities = (circleId: CircleId) => {
    setSelectedFocusCircle(circleId);
    setCommunityFilter(circleId);
    scrollToSection('comunidades');
  };

  const handleExploreOpportunities = (circleId: CircleId) => {
    setSelectedFocusCircle(circleId);
    setOppCircleFilter(circleId);
    scrollToSection('oportunidades');
  };

  const lastCardId = state.history[state.history.length - 1] ?? null;
  const lastAnsweredCard = lastCardId
    ? SWIPE_CARDS.find((card) => card.id === lastCardId) ?? null
    : null;
  const lastAnswerType = lastCardId ? state.answers[lastCardId] ?? null : null;
  const answeredCount = Object.keys(state.answers).length;
  const matchedCircleId = selectedFocusCircle ?? primaryCircleId;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--theme-canvas)] text-[var(--theme-ink)]">
      <Header
        hasMatch={primaryCircleId !== null}
        onStartInvitation={() => scrollToSection('convite')}
        onGoToMatch={() => scrollToSection('match')}
      />

      <main className="flex-1">
        {/* 1. Timeline */}
        <TimelineSection onJumpToInvitation={() => scrollToSection('convite')} />

        {/* 2. Convite ("E você?") */}
        <InvitationSection
          onAcceptInvitation={() => scrollToSection('swipe')}
          answeredCount={answeredCount}
        />

        {/* 3. Swipe (8 cards de hobbies, séries e rotina) */}
        <MatchDeckSection
          answers={state.answers}
          currentIndex={state.currentIndex}
          lastAnsweredCard={lastAnsweredCard}
          lastAnswerType={lastAnswerType}
          onAnswer={handleAnswer}
          onUndo={handleUndo}
          onReset={handleResetDeck}
          onGoToMatch={() => scrollToSection('match')}
        />

        {/* 4. Match (círculo principal + tradutor de currículo + outros círculos) */}
        <MatchSection
          answers={state.answers}
          primaryCircleId={primaryCircleId}
          selectedFocusCircle={selectedFocusCircle}
          onSelectFocusCircle={handleSelectFocusCircle}
          onExploreCommunities={handleExploreCommunities}
          onExploreOpportunities={handleExploreOpportunities}
          onResetDeck={handleResetDeck}
          onGoToSwipe={() => scrollToSection('swipe')}
        />

        {/* 5. Comunidades reais + plano de entrada salvo */}
        <CommunitiesSection
          activeFilter={communityFilter}
          matchedCircleId={matchedCircleId}
          onFilterChange={setCommunityFilter}
          savedCommunityIds={state.savedCommunityIds}
          savedOpportunityIds={state.savedOpportunityIds}
          onToggleSaveCommunity={handleToggleSaveCommunity}
          selectedStepIds={state.selectedStepIds}
          onToggleStep={handleToggleStep}
        />

        {/* 6. Curadoria de cursos, bolsas, bootcamps e eventos */}
        <OpportunitiesSection
          circleFilter={oppCircleFilter}
          kindFilter={oppKindFilter}
          momentFilter={oppMomentFilter}
          matchedCircleId={matchedCircleId}
          savedOpportunityIds={state.savedOpportunityIds}
          onCircleFilterChange={setOppCircleFilter}
          onKindFilterChange={setOppKindFilter}
          onMomentFilterChange={setOppMomentFilter}
          onToggleSaveOpportunity={handleToggleSaveOpportunity}
        />
      </main>

      <Footer />
    </div>
  );
}
