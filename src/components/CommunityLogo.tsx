import { logoOf } from '../data/logos.ts';
import { Avatar } from './Avatar.tsx';

/** O logo da comunidade. Sem logo, mostra as iniciais do nome. */
export function CommunityLogo({ community }: { community: { name: string; url: string } }) {
  const logo = logoOf(community);
  if (!logo) return <Avatar name={community.name} className="size-14 text-lg" />;
  return <img src={logo} alt="" width="56" height="56" loading="lazy" className="size-14 shrink-0 rounded-full bg-white object-contain" />;
}
