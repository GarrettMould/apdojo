/**
 * "Learn more" links for a lesson's study notes: the site's best explainer for each lesson the session
 * practiced (an Explained by Garrett guide, else a blog article, else the Macro lesson walkthrough).
 */
import { guideHref } from '@/data/teachingGuides';
import { contentForLesson, lessonCourseKey, lessonName } from '@/lib/lessonContent';
import type { LessonCourse, SkillLevel } from '@/lib/tutoringLessons';

const COURSE_TAGS: Record<LessonCourse, string> = {
  'AP Macroeconomics': 'ap_macroeconomics',
  'AP Microeconomics': 'ap_microeconomics',
  'AP Government': 'ap_us_government',
  'AP Statistics': 'ap_statistics',
};

export interface StudyNotesReadingLink {
  href: string;
  title: string;
  kind: 'Explained by Garrett' | 'Article' | 'Lesson walkthrough';
}

const MAX_LINKS = 4;

/** Links for the lessons practiced, weakest skills first, without repeats. */
export function studyNotesReading(
  course: LessonCourse | null,
  skills: { lesson: string | null; level: SkillLevel }[],
): StudyNotesReadingLink[] {
  const key = course ? lessonCourseKey(COURSE_TAGS[course]) : null;
  if (!key) return [];
  const lessons = [...new Set([...skills].sort((a, b) => a.level - b.level).flatMap((s) => (s.lesson ? [s.lesson] : [])))];
  const links: StudyNotesReadingLink[] = [];
  for (const lesson of lessons) {
    const content = contentForLesson(key, lesson);
    let link: StudyNotesReadingLink | null = null;
    if (content.guide) {
      link = { href: guideHref(content.guide), title: content.guide.title, kind: 'Explained by Garrett' };
    } else if (content.articles[0]) {
      link = { href: content.articles[0].href, title: content.articles[0].title, kind: 'Article' };
    } else if (content.lessonPageHref) {
      const name = lessonName(key, lesson);
      link = { href: content.lessonPageHref, title: `Lesson ${lesson}${name ? `: ${name}` : ''}`, kind: 'Lesson walkthrough' };
    }
    if (link && !links.some((l) => l.href === link.href)) links.push(link);
    if (links.length >= MAX_LINKS) break;
  }
  return links;
}
