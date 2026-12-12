import type { PremiumCopy } from '@/i18n/premium';

export interface AssistantAdapter { answer: (input: string) => string; }

export function getAssistantResponse(input: string, copy: PremiumCopy): { text: string; section?: string } {
  const normalized = input.trim().toLocaleLowerCase();
  if (!normalized) return { text: copy.assistant.unknown };
  if (/(education|study|university|kbtu|school|уч[её]б|образован|универс|білім|оқу|қбту)/i.test(normalized)) return { text: copy.assistant.answers.education, section: 'education' };
  if (/(football|sport|soccer|футбол|спорт|футбол|спорт|футбол)/i.test(normalized)) return { text: copy.assistant.answers.football, section: 'football' };
  if (/(skill|technology|java|python|react|javascript|c\+\+|навык|технолог|дағд|технолог)/i.test(normalized)) return { text: copy.assistant.answers.skills, section: 'skills' };
  if (/(project|campus|room|project|проект|кампус|жоба|аудитор)/i.test(normalized)) return { text: copy.assistant.answers.projects, section: 'projects' };
  if (/(achievement|champion|award|достиж|чемпион|жетістік|чемпион)/i.test(normalized)) return { text: copy.assistant.answers.achievements, section: 'achievements' };
  if (/(interest|chess|book|jiu|интерес|шахмат|книг|джиу|қызығ|шахмат)/i.test(normalized)) return { text: copy.assistant.answers.interests, section: 'interests' };
  if (/(goal|future|ai|machine learning|career|цель|будущ|план|жоспар|мақсат)/i.test(normalized)) return { text: copy.assistant.answers.goals, section: 'future' };
  return { text: copy.assistant.unknown };
}
