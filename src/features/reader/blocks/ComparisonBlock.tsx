import {
  ArrowRight,
  Check,
  CheckCircle2,
  Layers,
  X,
  XCircle,
} from 'lucide-react';
import type { LessonBlock } from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import { biArray } from '../../../i18n/bilingual';
import { renderInlineText } from './ProseAndCalloutBlock';

type ComparisonBlockData = Extract<LessonBlock, { type: 'comparison' }>;

function renderVariantHeaderIcon(variant: 'wrong' | 'right' | 'concept') {
  if (variant === 'wrong') {
    return <XCircle size={17} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (variant === 'right') {
    return <CheckCircle2 size={17} strokeWidth={1.75} aria-hidden="true" />;
  }
  return <Layers size={17} strokeWidth={1.75} aria-hidden="true" />;
}

function renderPointBulletIcon(variant: 'wrong' | 'right' | 'concept') {
  if (variant === 'wrong') {
    return <X size={14} strokeWidth={2} aria-hidden="true" />;
  }
  if (variant === 'right') {
    return <Check size={14} strokeWidth={2} aria-hidden="true" />;
  }
  return <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />;
}

interface CompareColumnProps {
  title: string;
  variant: 'wrong' | 'right' | 'concept';
  code?: string;
  points: string[];
}

function CompareColumn({ title, variant, code, points }: CompareColumnProps) {
  return (
    <div className={`lr-compare-card lr-compare-card--${variant}`}>
      <div className="lr-compare-head">
        {renderVariantHeaderIcon(variant)}
        <span>{renderInlineText(title)}</span>
      </div>
      {code ? (
        <pre className="lr-compare-code">
          <code>{code}</code>
        </pre>
      ) : null}
      <ul className="lr-compare-points">
        {points.map((pt, idx) => (
          <li key={idx} className="lr-compare-point">
            <span className="lr-compare-point-icon">
              {renderPointBulletIcon(variant)}
            </span>
            <span>{renderInlineText(pt)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface ComparisonBlockProps {
  block: ComparisonBlockData;
}

export function ComparisonBlock({ block }: ComparisonBlockProps) {
  const { lang, bi } = useStudyLanguage();

  const heading =
    block.heading || block.headingEn ? bi(block.heading, block.headingEn) : '';
  const leftTitle = bi(block.leftTitle, block.leftTitleEn);
  const leftPoints = biArray(block.leftPoints, block.leftPointsEn, lang);
  const rightTitle = bi(block.rightTitle, block.rightTitleEn);
  const rightPoints = biArray(block.rightPoints, block.rightPointsEn, lang);

  return (
    <section className="lr-comparison-wrap lr-measure-wide">
      {heading ? (
        <h2 className="lr-section-heading">{renderInlineText(heading)}</h2>
      ) : null}
      <div className="lr-comparison-grid">
        <CompareColumn
          title={leftTitle}
          variant={block.leftVariant}
          code={block.leftCode}
          points={leftPoints}
        />
        <CompareColumn
          title={rightTitle}
          variant={block.rightVariant}
          code={block.rightCode}
          points={rightPoints}
        />
      </div>
    </section>
  );
}
