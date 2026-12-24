import { ArrowDown } from 'lucide-react';

interface InvitationSectionProps {
  onAcceptInvitation: () => void;
  answeredCount: number;
}

export function InvitationSection({
  onAcceptInvitation,
  answeredCount,
}: InvitationSectionProps) {
  return (
    <section
      id="convite"
      className="scroll-mt-16 py-20 sm:py-28 border-t border-[var(--theme-line)] bg-[var(--theme-surface)]"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-accent)] mb-4">
          Agora a conversa vira para o seu lado
        </p>

        <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.08] font-medium tracking-tight text-[var(--theme-ink)] mb-5">
          Elas também tinham outras vidas. E você?
        </h2>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--theme-muted)] max-w-xl mx-auto mb-9">
          Responda a 8 cards rápidos sobre hobbies, séries e rotina. Não tem nota, perfil
          vocacional nem veredito sobre aptidão — só um espelho leve para descobrir com qual
          círculo as suas respostas mais conversam.
        </p>

        <button
          type="button"
          onClick={onAcceptInvitation}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
        >
          {answeredCount > 0 ? 'Continuar os cards' : 'E você?'}
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="mt-5 text-xs text-[var(--theme-muted)]">
          8 situações do dia a dia · Leva menos de dois minutos · Nada fica salvo fora deste navegador
        </p>
      </div>
    </section>
  );
}
