import { siBehance, siDribbble, siGithub, siGitlab, siInstagram, siMedium, siStackoverflow, siX, siYoutube, siMastodon, siKaggle, siOrcid, siResearchgate, siGooglescholar, siBluesky } from 'simple-icons';

import { standInOf } from './sample';
import { written } from './text';

export type Profile = { name: string; path?: string };

// LinkedIn asked simple-icons to remove its logo; this is the CC0 path the set shipped before that. LinkedIn's brand
// guidelines allow its logo for linking to a LinkedIn profile.
export const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const KNOWN: { name: string; path: string; hosts: string[] }[] = [
  { name: 'GitHub', path: siGithub.path, hosts: ['github.com'] },
  { name: 'GitLab', path: siGitlab.path, hosts: ['gitlab.com'] },
  { name: 'LinkedIn', path: LINKEDIN_PATH, hosts: ['linkedin.com'] },
  { name: 'X', path: siX.path, hosts: ['x.com', 'twitter.com'] },
  { name: 'Bluesky', path: siBluesky.path, hosts: ['bsky.app'] },
  { name: 'Mastodon', path: siMastodon.path, hosts: ['mastodon.social', 'mastodon.online', 'fosstodon.org'] },
  { name: 'Behance', path: siBehance.path, hosts: ['behance.net'] },
  { name: 'Dribbble', path: siDribbble.path, hosts: ['dribbble.com'] },
  { name: 'Medium', path: siMedium.path, hosts: ['medium.com'] },
  { name: 'Stack Overflow', path: siStackoverflow.path, hosts: ['stackoverflow.com'] },
  { name: 'Kaggle', path: siKaggle.path, hosts: ['kaggle.com'] },
  { name: 'YouTube', path: siYoutube.path, hosts: ['youtube.com', 'youtu.be'] },
  { name: 'Instagram', path: siInstagram.path, hosts: ['instagram.com'] },
  { name: 'ORCID', path: siOrcid.path, hosts: ['orcid.org'] },
  { name: 'ResearchGate', path: siResearchgate.path, hosts: ['researchgate.net'] },
  { name: 'Google Scholar', path: siGooglescholar.path, hosts: ['scholar.google.com'] },
];

/** The network a profile address belongs to; an unknown site is "Link" with the globe icon. */
export const profileOf = (url: string): Profile => {
  const host = written(standInOf(url)).split('/')[0].toLowerCase();
  const known = KNOWN.find((entry) => entry.hosts.some((h) => host === h || host.endsWith(`.${h}`)));
  return known ? { name: known.name, path: known.path } : { name: 'Link' };
};
