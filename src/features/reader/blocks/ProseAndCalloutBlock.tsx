import { useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  Info,
  Lightbulb,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import type { CalloutTone, LessonBlock } from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import { biArray, biMatrix } from '../../../i18n/bilingual';

type ProseBlock = Extract<LessonBlock, { type: 'prose' }>;
type CalloutBlock = Extract<LessonBlock, { type: 'callout' }>;
type TableBlock = Extract<LessonBlock, { type: 'table' }>;
type ImageBlock = Extract<LessonBlock, { type: 'image' }>;

export type ContentStaticBlock =
  | ProseBlock
  | CalloutBlock
  | TableBlock
  | ImageBlock;

const LETTER_CHECK_RE = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;
const CODE_EXPR_CHECK_RE = /[;={}\u2192]|==|!=|<=|>=/;

function GlossPill({
  leadingSpace,
  parenGroup,
}: {
  leadingSpace: string;
  parenGroup: string;
}) {
  const [open, setOpen] = useState(false);
  const inner = parenGroup.slice(1, -1).trim();

  return (
    <span className="rd-gloss" data-open={open ? 'true' : 'false'}>
      <span
        role="button"
        tabIndex={0}
        className="rd-gloss-badge"
        title={inner}
        aria-label={inner}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            setOpen((prev) => !prev);
          }
        }}
      >
        ···
      </span>
      <span className="rd-gloss-text">
        {leadingSpace}
        {parenGroup}
      </span>
    </span>
  );
}

function sanitizePlainPunctuationSpacing(text: string): string {
  if (!text) return text;
  return text.replace(/[ \t]+([,.;:!?])(?![A-Za-z0-9_])/g, '$1');
}

function renderPlainWithGloss(segment: string, keyPrefix: string): ReactNode {
  if (!segment) return segment;
  if (!segment.includes('(')) {
    return sanitizePlainPunctuationSpacing(segment);
  }

  // Only match parenthetical glosses preceded by horizontal whitespace so identifier calls like main() or O(n) are never wrapped
  const glossRegex = /([ \t]+)(\((?:[^()\n]|\([^()\n]*\))+\))/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = glossRegex.exec(segment)) !== null) {
    const [fullMatch, leadingSpace, parenGroup] = match;
    const inner = parenGroup.slice(1, -1).trim();

    if (!inner || !LETTER_CHECK_RE.test(inner) || CODE_EXPR_CHECK_RE.test(inner)) {
      continue;
    }

    if (match.index > lastIndex) {
      nodes.push(
        sanitizePlainPunctuationSpacing(segment.slice(lastIndex, match.index))
      );
    }
    nodes.push(
      <GlossPill
        key={`${keyPrefix}-g-${match.index}`}
        leadingSpace={leadingSpace}
        parenGroup={parenGroup}
      />
    );
    lastIndex = match.index + fullMatch.length;
  }

  if (nodes.length === 0) {
    return sanitizePlainPunctuationSpacing(segment);
  }

  if (lastIndex < segment.length) {
    nodes.push(sanitizePlainPunctuationSpacing(segment.slice(lastIndex)));
  }

  return nodes;
}

export function renderInlineText(text: string): ReactNode {
  if (!text) return null;
  const parts = text.split(
    /(`[^`]+`|\*\*(?:`[^`]+`|[^*\n])+\*\*|\*[^\s*](?:(?:`[^`]+`|[^*\n])*[^\s*])?\*)/g
  );
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="lr-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.length >= 4 && part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="lr-inline-strong">
          {renderInlineText(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.length >= 3 && part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="lr-inline-em">
          {renderInlineText(part.slice(1, -1))}
        </em>
      );
    }
    return renderPlainWithGloss(part, `t-${idx}`);
  });
}

type ParsedSegment =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] };

function parseProseBody(body: string): ParsedSegment[] {
  const rawChunks = body
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  const segments: ParsedSegment[] = [];

  for (const chunk of rawChunks) {
    const lines = chunk.split('\n');
    let pBuffer: string[] = [];
    let ulBuffer: string[] = [];
    let olBuffer: string[] = [];

    const flushP = () => {
      if (pBuffer.length > 0) {
        segments.push({ kind: 'p', text: pBuffer.join(' ') });
        pBuffer = [];
      }
    };
    const flushUl = () => {
      if (ulBuffer.length > 0) {
        segments.push({ kind: 'ul', items: ulBuffer });
        ulBuffer = [];
      }
    };
    const flushOl = () => {
      if (olBuffer.length > 0) {
        segments.push({ kind: 'ol', items: olBuffer });
        olBuffer = [];
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      if (/^[-*]\s+/.test(line)) {
        flushP();
        flushOl();
        ulBuffer.push(line.replace(/^[-*]\s+/, ''));
      } else if (/^\d+\.\s+/.test(line)) {
        flushP();
        flushUl();
        olBuffer.push(line.replace(/^\d+\.\s+/, ''));
      } else {
        flushUl();
        flushOl();
        pBuffer.push(line);
      }
    }

    flushP();
    flushUl();
    flushOl();
  }

  return segments;
}

function renderToneIcon(tone: CalloutTone) {
  switch (tone) {
    case 'info':
      return <Info size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'tip':
      return <Lightbulb size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'warning':
      return <AlertTriangle size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'rules':
      return <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
}

interface ConceptItem {
  title: string;
  body: string;
}

function parseConceptLeadIn(item: string): ConceptItem | null {
  const trimmed = item.trim();
  const match =
    trimmed.match(/^\*\*([^*]+?)\*\*\s*(?::|—|–|-)\s+(.+)$/) ||
    trimmed.match(/^\*\*([^*]+?):\*\*\s+(.+)$/);
  if (!match) return null;
  const title = match[1].trim();
  const body = match[2].trim();
  if (!title || !body) return null;
  return { title, body };
}

function extractConceptGridItems(items: string[]): ConceptItem[] | null {
  if (items.length < 2 || items.length > 8) return null;
  const parsed: ConceptItem[] = [];
  for (const item of items) {
    const concept = parseConceptLeadIn(item);
    if (!concept) return null;
    parsed.push(concept);
  }
  return parsed;
}

export interface ProseAndCalloutBlockProps {
  block: ContentStaticBlock;
  stepNumber?: number;
  onOpenLightbox: (image: { src: string; alt: string }) => void;
}

export function ProseAndCalloutBlock({
  block,
  stepNumber,
  onOpenLightbox,
}: ProseAndCalloutBlockProps) {
  const { lang, t, bi } = useStudyLanguage();
  const indexLabel =
    typeof stepNumber === 'number'
      ? String(stepNumber).padStart(2, '0')
      : null;

  if (block.type === 'prose') {
    const rawHeading =
      block.heading || block.headingEn
        ? bi(block.heading, block.headingEn)
        : '';
    const heading = indexLabel
      ? rawHeading.replace(/^\s*\d+[.)]\s+/, '')
      : rawHeading;
    const body = bi(block.body, block.bodyEn);
    const segments = parseProseBody(body);

    return (
      <section
        className={`lr-prose-section lr-measure-prose${
          heading ? ' lr-prose-section--headed' : ''
        }`}
      >
        <div className="lr-prose">
          {heading ? (
            <h2 className="lr-prose-heading">
              {indexLabel ? (
                <span className="lr-heading-index tabular-nums">
                  {indexLabel}
                </span>
              ) : null}
              <span>{renderInlineText(heading)}</span>
            </h2>
          ) : null}
          {segments.map((seg, idx) => {
            if (seg.kind === 'ul') {
              const conceptItems = extractConceptGridItems(seg.items);
              if (conceptItems) {
                return (
                  <div key={idx} className="lr-concept-grid">
                    {conceptItems.map((concept, i) => (
                      <div key={i} className="lr-concept-tile">
                        <div className="lr-concept-title">
                          {renderInlineText(concept.title)}
                        </div>
                        <p className="lr-concept-body">
                          {renderInlineText(concept.body)}
                        </p>
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <ul key={idx} className="lr-prose-list">
                  {seg.items.map((item, i) => (
                    <li key={i}>{renderInlineText(item)}</li>
                  ))}
                </ul>
              );
            }
            if (seg.kind === 'ol') {
              return (
                <ol key={idx} className="lr-prose-list">
                  {seg.items.map((item, i) => (
                    <li key={i}>{renderInlineText(item)}</li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={idx} className="lr-prose-p">
                {renderInlineText(seg.text)}
              </p>
            );
          })}
        </div>
      </section>
    );
  }

  if (block.type === 'callout') {
    const title = bi(block.title, block.titleEn);
    const items = biArray(block.items, block.itemsEn, lang);

    return (
      <aside className={`lr-callout lr-callout--${block.tone} lr-measure-prose`}>
        <div className="lr-callout-header">
          <span className="lr-callout-icon">{renderToneIcon(block.tone)}</span>
          <h3 className="lr-callout-title">{renderInlineText(title)}</h3>
        </div>
        <ul className="lr-callout-items">
          {items.map((item, idx) => (
            <li key={idx} className="lr-callout-item">
              <span className="lr-callout-bullet" aria-hidden="true" />
              <span>{renderInlineText(item)}</span>
            </li>
          ))}
        </ul>
      </aside>
    );
  }

  if (block.type === 'table') {
    const rawHeading =
      block.heading || block.headingEn
        ? bi(block.heading, block.headingEn)
        : '';
    const heading = indexLabel
      ? rawHeading.replace(/^\s*\d+[.)]\s+/, '')
      : rawHeading;
    const headers = biArray(block.headers, block.headersEn, lang);
    const rows = biMatrix(block.rows, block.rowsEn, lang);

    return (
      <section
        className={`lr-table-wrap lr-measure-wide${
          heading ? ' lr-table-wrap--headed' : ''
        }`}
      >
        {heading ? (
          <h2 className="lr-section-heading">
            {indexLabel ? (
              <span className="lr-heading-index tabular-nums">
                {indexLabel}
              </span>
            ) : null}
            <span>{renderInlineText(heading)}</span>
          </h2>
        ) : null}
        <div className="lr-table-scroll">
          <table className="lr-table">
            <thead>
              <tr>
                {headers.map((header, idx) => (
                  <th key={idx} scope="col">
                    {renderInlineText(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{renderInlineText(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  const isDiagram = block.aspectHint === 'diagram';
  const altText = bi(block.alt, block.altEn);

  return (
    <div
      className={`lr-image-frame lr-measure-wide${isDiagram ? ' lr-image-frame--diagram' : ''}`}
      onClick={() => onOpenLightbox({ src: block.src, alt: altText })}
    >
      <img
        src={block.src}
        alt={altText}
        loading="lazy"
        className="lr-image-el"
      />
      <button
        type="button"
        className="lr-image-zoom-btn"
        onClick={(e) => {
          e.stopPropagation();
          onOpenLightbox({ src: block.src, alt: altText });
        }}
        aria-label={t(
          `Phóng to hình ảnh: ${altText}`,
          `Enlarge image: ${altText}`
        )}
      >
        <Maximize2 size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('Phóng to ảnh', 'Enlarge Image')}</span>
      </button>
    </div>
  );
}
