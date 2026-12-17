import type { CurriculumData } from '../types/curriculum';
import { ky1Semester } from './semesters/ky1';
import { ky2Semester } from './semesters/ky2';
import { ky3Semester } from './semesters/ky3';

export const seedCurriculum: CurriculumData = {
  studentName: 'Sinh viên SE — FPTU (SE Student — FPTU)',
  studentNameEn: 'SE Student — FPTU (Sinh viên Kỹ thuật Phần mềm)',
  university: 'Đại học FPT (FPT University)',
  universityEn: 'FPT University (Đại học FPT)',
  currentTransitionNote:
    'Đã hoàn thành Kỳ 2 (Semester 2 Completed) • Đang trong kỳ nghỉ chuyển tiếp (Transition Break) chuẩn bị bước vào Kỳ 3 chuyên ngành Kỹ thuật Phần mềm (Software Engineering)',
  currentTransitionNoteEn:
    'Semester 2 Completed (Đã hoàn thành Kỳ 2) • Currently on Transition Break (Kỳ nghỉ chuyển tiếp) preparing for Semester 3 Software Engineering (Chuyên ngành Kỹ thuật Phần mềm)',
  activeSemesterId: 'sem-2',
  semesters: [ky1Semester, ky2Semester, ky3Semester],
};

export function createCleanCurriculumFromSeed(current?: CurriculumData): CurriculumData {
  const source = current ?? seedCurriculum;
  return {
    ...source,
    semesters: source.semesters.map((sem) => ({
      ...sem,
      subjects: sem.subjects.filter((sub) => !sub.isSample),
    })),
  };
}
