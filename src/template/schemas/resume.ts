import { z } from 'astro/zod';

/**
 * The shape of `src/content/data.json`. Every field is optional: a missing or empty value renders
 * nothing instead of failing the build, so a half-filled resume still publishes. Keys added in 2.0.0
 * (showPhoto, openToWork, links, experience location, certifications, look) have defaults, so a 1.x
 * data.json renders as before.
 */
const text = z.string().trim().catch('');
const list = <T extends z.ZodType>(item: T) => z.array(item).catch([]);
const link = z.object({ text, url: text }).catch({ text: '', url: '' });

export const FONTS = ['inter', 'lora'] as const;
export const ACCENTS = ['blue', 'green', 'ink'] as const;

export const ResumeSchema = z.object({
  profile: z
    .object({
      name: text,
      title: text,
      location: text,
      avatar: text,
      showPhoto: z.boolean().catch(true),
      openToWork: z.boolean().catch(false),
    })
    .catch({ name: '', title: '', location: '', avatar: '', showPhoto: true, openToWork: false }),
  about: text,
  contact: z
    .object({ email: text, phone: text, linkedin: link, website: link, links: list(text) })
    .catch({ email: '', phone: '', linkedin: { text: '', url: '' }, website: { text: '', url: '' }, links: [] }),
  languages: list(z.object({ name: text, level: text })),
  experience: list(z.object({ role: text, company: text, period: text, location: text, bullets: list(text) })),
  education: list(z.object({ year: text, title: text, school: text })),
  certifications: list(z.object({ year: text, title: text, issuer: text })),
  skills: z
    .object({ technical: list(text), professional: list(text) })
    .catch({ technical: [], professional: [] }),
  projects: list(z.object({ title: text, description: text, tech: text, url: text })),
  look: z
    .object({ font: z.enum(FONTS).catch('inter'), accent: z.enum(ACCENTS).catch('blue') })
    .catch({ font: 'inter', accent: 'blue' }),
});

export type ResumeData = z.infer<typeof ResumeSchema>;
