// The template's sample content belongs to a made-up person, Sam Rivera. Their profile links point at F7CMS's page
// for them (https://f7cms.com/samrivera/<network>) rather than at somebody's real account, yet still show as that
// network: its logo and @samrivera. Your own links never match this, so it only ever touches the sample content.

const SAMPLE = /^(?:https?:\/\/)?(?:www\.)?f7cms\.com\/samrivera\/([a-z]+)\/?(?:[?#].*)?$/i;

const SAMPLE_PROFILES: Record<string, string> = {
  github: 'https://github.com/samrivera',
  gitlab: 'https://gitlab.com/samrivera',
  x: 'https://x.com/samrivera',
  linkedin: 'https://www.linkedin.com/in/samrivera',
  instagram: 'https://instagram.com/samrivera',
  youtube: 'https://www.youtube.com/@samrivera',
  bluesky: 'https://bsky.app/profile/samrivera',
  threads: 'https://www.threads.net/@samrivera',
  mastodon: 'https://mastodon.social/@samrivera',
  behance: 'https://www.behance.net/samrivera',
  dribbble: 'https://dribbble.com/samrivera',
  medium: 'https://medium.com/@samrivera',
  substack: 'https://samrivera.substack.com',
  tiktok: 'https://www.tiktok.com/@samrivera',
};

/** The address to read a link as: a sample link's network address, any other link unchanged. */
export const standInOf = (url: string): string => {
  const network = SAMPLE.exec(url.trim())?.[1]?.toLowerCase();
  return (network && SAMPLE_PROFILES[network]) || url;
};
