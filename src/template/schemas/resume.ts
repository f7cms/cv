import { z } from 'astro/zod';

/**
 * The shape of `src/content/data.json`. Every field is optional: a missing or empty value renders
 * nothing instead of failing the build, so a half-filled resume still publishes.
 */
const text = z.string().trim().catch('');
const list = <T extends z.ZodType>(item: T) => z.array(item).catch([]);
const link = z.object({ text, url: text }).catch({ text: '', url: '' });

export const ResumeSchema = z.object({
  profile: z
    .object({ name: text, title: text, location: text, avatar: text })
    .catch({ name: '', title: '', location: '', avatar: '' }),
  about: text,
  contact: z
    .object({ email: text, phone: text, linkedin: link, website: link })
    .catch({ email: '', phone: '', linkedin: { text: '', url: '' }, website: { text: '', url: '' } }),
  languages: list(z.object({ name: text, level: text })),
  experience: list(z.object({ role: text, company: text, period: text, bullets: list(text) })),
  education: list(z.object({ year: text, title: text, school: text })),
  skills: z
    .object({ technical: list(text), professional: list(text) })
    .catch({ technical: [], professional: [] }),
  projects: list(z.object({ title: text, description: text, tech: text, url: text })),
});

export type ResumeData = z.infer<typeof ResumeSchema>;
