import type { CircleId } from '../data/cards.ts';
import { openJobs } from '../data/jobs.ts';
import { formatDate } from '../lib/dates.ts';
import { ExternalLink } from './ExternalLink.tsx';

export function JobList({ circleIds }: { circleIds: CircleId[] }) {
  const jobs = openJobs(circleIds);

  if (jobs.length === 0) {
    return <p className="mt-6 max-w-[36rem]">Nenhuma vaga com inscrição aberta nesta área agora. As comunidades costumam divulgar vagas primeiro.</p>;
  }

  return (
    <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <li key={job.company + job.title}>
          <p className="font-semibold">Inscrições até {formatDate(job.deadline)}</p>
          <p className="mt-1 font-display text-2xl leading-tight font-bold">{job.title}, {job.company}</p>
          <p className="mt-2">{job.description}</p>
          <div className="mt-1 flex flex-wrap gap-x-6">
            <ExternalLink href={job.applyUrl}>Ver inscrição</ExternalLink>
            {job.sourceUrl !== job.applyUrl && <ExternalLink href={job.sourceUrl}>Fonte</ExternalLink>}
          </div>
        </li>
      ))}
    </ul>
  );
}
