import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bug,
  Check,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  ListChecks,
  RotateCcw,
  Wrench,
  XCircle,
} from 'lucide-react';
import type { LessonBlock } from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import { biArray } from '../../../i18n/bilingual';
import {
  IdeSavedPathBar,
  OpenInIdeButton,
  type SavedPracticeFileInfo,
  type SupportedCodeLanguage,
} from './OpenInIdeButton';
import { renderInlineText } from './ProseAndCalloutBlock';

type QuizBlockData = Extract<LessonBlock, { type: 'quiz' }>;
type ChecklistBlockData = Extract<LessonBlock, { type: 'checklist' }>;
type BugHuntBlockData = Extract<LessonBlock, { type: 'bug_hunt' }>;

export type PracticeInteractiveBlock =
  | QuizBlockData
  | ChecklistBlockData
  | BugHuntBlockData;

interface QuizViewProps {
  lessonId: string;
  block: QuizBlockData;
  savedScore?: { correct: number; total: number };
  onRecordQuizScore: (
    lessonId: string,
    blockId: string,
    correct: number,
    total: number
  ) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function QuizView({
  lessonId,
  block,
  savedScore,
  onRecordQuizScore,
}: QuizViewProps) {
  const { lang, t, bi } = useStudyLanguage();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [needsSelectionHint, setNeedsSelectionHint] = useState(false);

  useEffect(() => {
    setSelected({});
    setIsSubmitted(false);
    setNeedsSelectionHint(false);
  }, [lessonId, block.id]);

  const totalQuestions = block.questions.length;
  const answeredCount = Object.keys(selected).length;

  const currentCorrectCount = useMemo(() => {
    return block.questions.reduce((acc, q) => {
      return selected[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [block.questions, selected]);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
    setNeedsSelectionHint(false);
  };

  const handleCheckAnswers = () => {
    if (totalQuestions === 0) return;
    if (answeredCount === 0) {
      setNeedsSelectionHint(true);
      return;
    }
    setNeedsSelectionHint(false);
    setIsSubmitted(true);
    onRecordQuizScore(lessonId, block.id, currentCorrectCount, totalQuestions);
  };

  const handleResetQuiz = () => {
    setSelected({});
    setIsSubmitted(false);
    setNeedsSelectionHint(false);
  };

  const quizTitle = bi(block.title, block.titleEn);

  return (
    <section className="lr-practice-card lr-measure-wide">
      <div className="lr-practice-header">
        <div className="lr-practice-title-row">
          <span className="lr-practice-icon" aria-hidden="true">
            <HelpCircle size={17} strokeWidth={1.75} />
          </span>
          <h3 className="lr-practice-title">{renderInlineText(quizTitle)}</h3>
        </div>
        <div className="lr-meta-row">
          <span className="lr-pill tabular-nums">
            {totalQuestions}{' '}
            {t('câu hỏi', totalQuestions === 1 ? 'question' : 'questions')}
          </span>
          {savedScore ? (
            <span className="lr-pill lr-pill--done tabular-nums">
              <CheckCircle2 size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {t('Điểm gần nhất', 'Latest score')}: {savedScore.correct}/
                {savedScore.total}
              </span>
            </span>
          ) : null}
        </div>
      </div>

      <div className="lr-quiz-list">
        {block.questions.map((question, qIdx) => {
          const pickedIndex = selected[question.id];
          const isAnswered = typeof pickedIndex === 'number';
          const isRight = isAnswered && pickedIndex === question.correctIndex;
          const promptText = bi(question.prompt, question.promptEn);
          const optionsList = biArray(
            question.options,
            question.optionsEn,
            lang
          );
          const explanationText = bi(
            question.explanation,
            question.explanationEn
          );

          return (
            <div key={question.id} className="lr-quiz-q">
              <div className="lr-quiz-prompt-row">
                <span className="lr-quiz-q-num tabular-nums">
                  {t(`Câu ${qIdx + 1}`, `Question ${qIdx + 1}`)}
                </span>
                <p className="lr-quiz-prompt">{renderInlineText(promptText)}</p>
              </div>

              {question.codeSnippet ? (
                <pre className="lr-quiz-code">
                  <code>{question.codeSnippet}</code>
                </pre>
              ) : null}

              <div
                className="lr-quiz-options"
                role="radiogroup"
                aria-label={t(
                  `Câu ${qIdx + 1}: ${promptText}`,
                  `Question ${qIdx + 1}: ${promptText}`
                )}
              >
                {optionsList.map((opt, optIdx) => {
                  const isPicked = pickedIndex === optIdx;
                  const isCorrectOpt = optIdx === question.correctIndex;

                  let stateClass = '';
                  if (isSubmitted) {
                    if (isCorrectOpt) {
                      stateClass = ' lr-quiz-opt--correct';
                    } else if (isPicked) {
                      stateClass = ' lr-quiz-opt--wrong';
                    }
                  } else if (isPicked) {
                    stateClass = ' lr-quiz-opt--selected';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      role="radio"
                      aria-checked={isPicked}
                      disabled={isSubmitted}
                      className={`lr-quiz-opt${stateClass}`}
                      onClick={() => handleSelectOption(question.id, optIdx)}
                    >
                      <span className="lr-quiz-opt-left">
                        <span className="lr-quiz-letter">
                          {OPTION_LETTERS[optIdx] ?? String(optIdx + 1)}
                        </span>
                        <span>{renderInlineText(opt)}</span>
                      </span>

                      {isSubmitted && isCorrectOpt ? (
                        <CheckCircle2
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          style={{ color: 'var(--success)', flexShrink: 0 }}
                        />
                      ) : null}

                      {isSubmitted && isPicked && !isCorrectOpt ? (
                        <XCircle
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          style={{ color: 'var(--danger)', flexShrink: 0 }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {isSubmitted ? (
                <div
                  className={`lr-quiz-explain ${
                    isRight
                      ? 'lr-quiz-explain--right'
                      : 'lr-quiz-explain--wrong'
                  }`}
                >
                  {isRight ? (
                    <CheckCircle2
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      style={{
                        color: 'var(--success)',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    />
                  ) : (
                    <AlertCircle
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      style={{
                        color: 'var(--warning)',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    />
                  )}
                  <div>
                    <strong className="lr-inline-strong">
                      {isRight
                        ? t('Chính xác. ', 'Correct. ')
                        : isAnswered
                          ? t('Chưa chính xác. ', 'Incorrect. ')
                          : t('Chưa chọn phương án. ', 'No option selected. ')}
                    </strong>
                    {renderInlineText(explanationText)}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="lr-practice-footer">
        {isSubmitted ? (
          <>
            <div className="lr-quiz-status tabular-nums">
              <CheckCircle2
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                style={{ color: 'var(--success)' }}
              />
              <span>
                {t('Kết quả bài làm:', 'Quiz score:')}{' '}
                <strong>
                  {currentCorrectCount}/{totalQuestions}
                </strong>{' '}
                {t('câu chính xác', 'correct')}
              </span>
            </div>
            <button type="button" className="lr-btn" onClick={handleResetQuiz}>
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Làm lại câu hỏi', 'Retry Quiz')}</span>
            </button>
          </>
        ) : (
          <>
            <div
              className={`lr-quiz-status tabular-nums${
                needsSelectionHint ? ' lr-quiz-status--warn' : ''
              }`}
            >
              {needsSelectionHint ? (
                <>
                  <AlertCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {t(
                      'Chọn ít nhất một đáp án trước khi kiểm tra',
                      'Select at least one answer before checking'
                    )}
                  </span>
                </>
              ) : (
                <span>
                  {t(
                    `Đã chọn ${answeredCount}/${totalQuestions} câu trả lời`,
                    `Selected ${answeredCount}/${totalQuestions} answers`
                  )}
                </span>
              )}
            </div>
            <button
              type="button"
              className="lr-btn lr-btn--primary"
              onClick={handleCheckAnswers}
            >
              <CheckCircle2 size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Kiểm tra đáp án', 'Check Answers')}</span>
            </button>
          </>
        )}
      </div>
    </section>
  );
}

interface ChecklistViewProps {
  lessonId: string;
  block: ChecklistBlockData;
  isItemChecked: (itemId: string) => boolean;
  onToggleChecklistItem: (lessonId: string, itemId: string) => void;
}

function ChecklistView({
  lessonId,
  block,
  isItemChecked,
  onToggleChecklistItem,
}: ChecklistViewProps) {
  const { t, bi } = useStudyLanguage();
  const total = block.items.length;
  const checkedCount = block.items.reduce(
    (acc, item) => (isItemChecked(item.id) ? acc + 1 : acc),
    0
  );
  const ratio = total > 0 ? checkedCount / total : 0;
  const allDone = total > 0 && checkedCount === total;
  const checklistTitle = bi(block.title, block.titleEn);

  return (
    <section className="lr-practice-card lr-measure-prose">
      <div className="lr-practice-header">
        <div className="lr-practice-title-row">
          <span className="lr-practice-icon" aria-hidden="true">
            <ListChecks size={17} strokeWidth={1.75} />
          </span>
          <h3 className="lr-practice-title">
            {renderInlineText(checklistTitle)}
          </h3>
        </div>
        <span
          className={`lr-pill tabular-nums${allDone ? ' lr-pill--done' : ''}`}
        >
          {allDone ? (
            <CheckCircle2 size={13} strokeWidth={1.75} aria-hidden="true" />
          ) : null}
          <span>
            {t(
              `Đã đạt ${checkedCount}/${total} tiêu chí`,
              `${checkedCount}/${total} criteria met`
            )}
          </span>
        </span>
      </div>

      <div className="lr-progress-track" aria-hidden="true">
        <div
          className="lr-progress-fill"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>

      <div
        className="lr-checklist-items"
        role="group"
        aria-label={checklistTitle}
      >
        {block.items.map((item) => {
          const checked = isItemChecked(item.id);
          const itemText = bi(item.text, item.textEn);
          const itemHint =
            item.hint || item.hintEn ? bi(item.hint, item.hintEn) : '';

          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={checked}
              className={`lr-check-item${checked ? ' lr-check-item--done' : ''}`}
              onClick={() => onToggleChecklistItem(lessonId, item.id)}
            >
              <span className="lr-check-box" aria-hidden="true">
                <Check size={13} strokeWidth={2.3} />
              </span>
              <span className="lr-check-copy">
                <span className="lr-check-text">
                  {renderInlineText(itemText)}
                </span>
                {itemHint ? (
                  <span className="lr-check-hint">
                    {renderInlineText(itemHint)}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

interface BugHuntViewProps {
  lessonId: string;
  block: BugHuntBlockData;
  subjectCode?: string;
  lessonCode?: string;
}

function inferBugHuntFileMeta(
  buggyCode: string,
  title: string,
  lessonCode?: string
): {
  filename: string;
  language: SupportedCodeLanguage;
  languageLabel: string;
} {
  const safeSlug =
    (lessonCode || 'practice')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'practice';
  const safeUnderscore = safeSlug.replace(/-/g, '_');

  const javaClassMatch = buggyCode.match(
    /\bpublic\s+(?:class|interface|enum|record)\s+([A-Za-z_][A-Za-z0-9_]*)/
  );
  if (
    javaClassMatch ||
    /\bSystem\.out\.print/.test(buggyCode) ||
    /\bjava\b/i.test(title)
  ) {
    const className = javaClassMatch ? javaClassMatch[1] : 'BugHuntPractice';
    return {
      filename: `${className}.java`,
      language: 'java',
      languageLabel: 'Java',
    };
  }

  if (
    /<!doctype\s+html/i.test(buggyCode) ||
    /<(html|head|body|form|header|main|article|section|div|input|button|img)\b/i.test(
      buggyCode
    ) ||
    /\bhtml/i.test(title)
  ) {
    return {
      filename: `bug-hunt-${safeSlug}.html`,
      language: 'html',
      languageLabel: 'HTML5',
    };
  }

  if (/#include\s*[<"]|\bint\s+main\s*\(/.test(buggyCode)) {
    return {
      filename: `bug_hunt_${safeUnderscore}.c`,
      language: 'c',
      languageLabel: 'C',
    };
  }

  if (
    /\b(SELECT|CREATE\s+TABLE|INSERT\s+INTO|UPDATE|DELETE\s+FROM|JOIN)\b/i.test(
      buggyCode
    )
  ) {
    return {
      filename: `bug_hunt_${safeUnderscore}.sql`,
      language: 'sql',
      languageLabel: 'SQL',
    };
  }

  if (
    /\b(const|let|function|document\.querySelector|console\.log|addEventListener)\b/.test(
      buggyCode
    )
  ) {
    return {
      filename: `bug-hunt-${safeSlug}.js`,
      language: 'javascript',
      languageLabel: 'JavaScript',
    };
  }

  if (/\{[^}]*:[^}]*;\s*\}/.test(buggyCode) && /\bcss\b/i.test(title)) {
    return {
      filename: `bug-hunt-${safeSlug}.css`,
      language: 'css',
      languageLabel: 'CSS3',
    };
  }

  return {
    filename: `bug-hunt-${safeSlug}.html`,
    language: 'html',
    languageLabel: 'HTML5',
  };
}

function BugHuntView({
  lessonId,
  block,
  subjectCode,
  lessonCode,
}: BugHuntViewProps) {
  const { t, bi } = useStudyLanguage();
  const [flaggedLines, setFlaggedLines] = useState<Record<number, boolean>>({});
  const [spottedBugs, setSpottedBugs] = useState<Record<string, boolean>>({});
  const [revealedBugs, setRevealedBugs] = useState<Record<string, boolean>>({});
  const [savedInfo, setSavedInfo] = useState<SavedPracticeFileInfo | null>(
    null
  );

  useEffect(() => {
    setFlaggedLines({});
    setSpottedBugs({});
    setRevealedBugs({});
    setSavedInfo(null);
  }, [lessonId, block.id]);

  const bugFileMeta = useMemo(
    () => inferBugHuntFileMeta(block.buggyCode, block.title, lessonCode),
    [block.buggyCode, block.title, lessonCode]
  );

  const codeLines = useMemo(() => {
    return block.buggyCode.replace(/\r\n/g, '\n').split('\n');
  }, [block.buggyCode]);

  const totalBugs = block.bugs.length;
  const spottedCount = block.bugs.reduce(
    (acc, bug) => (spottedBugs[bug.id] ? acc + 1 : acc),
    0
  );
  const revealedCount = block.bugs.reduce(
    (acc, bug) => (revealedBugs[bug.id] ? acc + 1 : acc),
    0
  );
  const allRevealed = totalBugs > 0 && revealedCount === totalBugs;

  const toggleFlagLine = (lineNumber: number) => {
    setFlaggedLines((prev) => ({
      ...prev,
      [lineNumber]: !prev[lineNumber],
    }));
  };

  const toggleSpottedBug = (bugId: string) => {
    setSpottedBugs((prev) => ({
      ...prev,
      [bugId]: !prev[bugId],
    }));
  };

  const toggleRevealBug = (bugId: string) => {
    setRevealedBugs((prev) => ({
      ...prev,
      [bugId]: !prev[bugId],
    }));
  };

  const handleToggleRevealAll = () => {
    if (allRevealed) {
      setRevealedBugs({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const bug of block.bugs) {
      next[bug.id] = true;
    }
    setRevealedBugs(next);
  };

  const bugHuntTitle = bi(block.title, block.titleEn);
  const bugHuntDesc = bi(block.description, block.descriptionEn);

  return (
    <section className="lr-practice-card lr-measure-wide">
      <div className="lr-practice-header">
        <div className="lr-practice-title-row">
          <span className="lr-practice-icon" aria-hidden="true">
            <Bug size={17} strokeWidth={1.75} />
          </span>
          <h3 className="lr-practice-title">
            {renderInlineText(bugHuntTitle)}
          </h3>
        </div>
        <span
          className={`lr-pill tabular-nums${
            totalBugs > 0 && spottedCount === totalBugs ? ' lr-pill--done' : ''
          }`}
        >
          {t(
            `Đã phát hiện ${spottedCount}/${totalBugs} lỗi`,
            `Spotted ${spottedCount}/${totalBugs} bugs`
          )}
        </span>
      </div>

      <div className="lr-bughunt-desc">{renderInlineText(bugHuntDesc)}</div>

      <div className="lr-bughunt-code-header">
        <div className="lr-sandbox-file">
          <Code2 size={15.5} strokeWidth={1.75} aria-hidden="true" />
          <span className="lr-sandbox-filename">{bugFileMeta.filename}</span>
          <span className="lr-sandbox-lang">{bugFileMeta.languageLabel}</span>
        </div>

        <div className="lr-sandbox-actions">
          <OpenInIdeButton
            filename={bugFileMeta.filename}
            language={bugFileMeta.language}
            code={block.buggyCode}
            subjectCode={subjectCode}
            lessonCode={lessonCode}
            onSavedInfo={setSavedInfo}
          />
        </div>
      </div>

      <IdeSavedPathBar
        savedInfo={savedInfo}
        filename={bugFileMeta.filename}
        language={bugFileMeta.language}
        code={block.buggyCode}
        subjectCode={subjectCode}
        lessonCode={lessonCode}
      />

      <div
        className="lr-bughunt-code"
        role="region"
        aria-label={t(
          'Đoạn mã nguồn cần tìm lỗi',
          'Buggy source code to inspect'
        )}
      >
        {codeLines.map((line, idx) => {
          const lineNumber = idx + 1;
          const isFlagged = Boolean(flaggedLines[lineNumber]);
          return (
            <button
              key={lineNumber}
              type="button"
              className={`lr-bughunt-line${
                isFlagged ? ' lr-bughunt-line--flagged' : ''
              }`}
              onClick={() => toggleFlagLine(lineNumber)}
              aria-pressed={isFlagged}
              title={t(
                'Nhấn vào dòng để đánh dấu nghi ngờ có lỗi',
                'Click line to flag a suspected bug'
              )}
            >
              <span className="lr-bughunt-ln tabular-nums">{lineNumber}</span>
              <span className="lr-bughunt-src">{line || ' '}</span>
            </button>
          );
        })}
      </div>

      <div className="lr-bughunt-toolbar">
        <span className="tabular-nums">
          {t(
            `Nhấn vào dòng mã nghi ngờ rồi đối chiếu từng lỗi bên dưới (đã mở ${revealedCount}/${totalBugs} lời giải)`,
            `Click suspected lines above, then verify each bug below (${revealedCount}/${totalBugs} fixes revealed)`
          )}
        </span>
        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={handleToggleRevealAll}
        >
          {allRevealed ? (
            <>
              <EyeOff size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {t('Ẩn tất cả lời giải', 'Hide All Fixes')}
              </span>
            </>
          ) : (
            <>
              <Eye size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {t('Hiện tất cả lời giải', 'Reveal All Fixes')}
              </span>
            </>
          )}
        </button>
      </div>

      <div className="lr-bughunt-list">
        {block.bugs.map((bug, idx) => {
          const isSpotted = Boolean(spottedBugs[bug.id]);
          const isRevealed = Boolean(revealedBugs[bug.id]);
          const lineHintText = bi(bug.lineHint, bug.lineHintEn);
          const issueText = bi(bug.issue, bug.issueEn);
          const fixText = bi(bug.fix, bug.fixEn);

          return (
            <div key={bug.id} className="lr-bug-row">
              <div className="lr-bug-top">
                <div className="lr-bug-label-group">
                  <span className="lr-bug-badge tabular-nums">
                    {t(`Lỗi #${idx + 1}`, `Bug #${idx + 1}`)}
                  </span>
                  {isRevealed ? (
                    <span className="lr-bug-line-hint">
                      {renderInlineText(lineHintText)}
                    </span>
                  ) : null}
                </div>

                <div className="lr-bug-actions">
                  <button
                    type="button"
                    className={`lr-btn lr-btn--sm${
                      isSpotted ? ' lr-btn--success' : ''
                    }`}
                    onClick={() => toggleSpottedBug(bug.id)}
                    aria-pressed={isSpotted}
                  >
                    <CheckCircle2
                      size={13.5}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>
                      {isSpotted
                        ? t('Đã tự tìm ra', 'Spotted It')
                        : t('Đánh dấu đã tìm ra', 'Mark as Spotted')}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`lr-btn lr-btn--sm${
                      isRevealed ? ' lr-btn--active-toggle' : ''
                    }`}
                    onClick={() => toggleRevealBug(bug.id)}
                    aria-expanded={isRevealed}
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff
                          size={13.5}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{t('Ẩn lời giải', 'Hide Fix')}</span>
                      </>
                    ) : (
                      <>
                        <Eye
                          size={13.5}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{t('Hiện lời giải', 'Reveal Fix')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {isRevealed ? (
                <div className="lr-bug-solution">
                  <div>
                    <strong className="lr-inline-strong">
                      {t('Vị trí lỗi: ', 'Location: ')}
                    </strong>
                    <span>{renderInlineText(lineHintText)}</span>
                  </div>
                  <div>
                    <strong className="lr-inline-strong">
                      {t('Nguyên nhân: ', 'Issue: ')}
                    </strong>
                    <span>{renderInlineText(issueText)}</span>
                  </div>
                  <div className="lr-bug-fix-box">
                    <Wrench
                      size={13.5}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      style={{
                        verticalAlign: '-2px',
                        marginRight: '6px',
                        color: 'var(--success)',
                      }}
                    />
                    <strong className="lr-inline-strong">
                      {t('Cách sửa: ', 'Fix: ')}
                    </strong>
                    <span>{renderInlineText(fixText)}</span>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export interface QuizAndPracticeBlockProps {
  lessonId: string;
  subjectCode?: string;
  lessonCode?: string;
  block: PracticeInteractiveBlock;
  savedQuizScore?: { correct: number; total: number };
  isChecklistItemChecked: (itemId: string) => boolean;
  onRecordQuizScore: (
    lessonId: string,
    blockId: string,
    correct: number,
    total: number
  ) => void;
  onToggleChecklistItem: (lessonId: string, itemId: string) => void;
}

export function QuizAndPracticeBlock({
  lessonId,
  subjectCode,
  lessonCode,
  block,
  savedQuizScore,
  isChecklistItemChecked,
  onRecordQuizScore,
  onToggleChecklistItem,
}: QuizAndPracticeBlockProps) {
  if (block.type === 'quiz') {
    return (
      <QuizView
        lessonId={lessonId}
        block={block}
        savedScore={savedQuizScore}
        onRecordQuizScore={onRecordQuizScore}
      />
    );
  }

  if (block.type === 'checklist') {
    return (
      <ChecklistView
        lessonId={lessonId}
        block={block}
        isItemChecked={isChecklistItemChecked}
        onToggleChecklistItem={onToggleChecklistItem}
      />
    );
  }

  return (
    <BugHuntView
      lessonId={lessonId}
      block={block}
      subjectCode={subjectCode}
      lessonCode={lessonCode}
    />
  );
}
