import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useStudyLanguage } from '../i18n/LanguageContext';

export interface ClipTabItem {
  id: string;
  label: string;
  badge?: string;
}

export interface ClipPathTabsProps {
  items: ClipTabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
}

export const ClipPathTabs: React.FC<ClipPathTabsProps> = ({
  items,
  activeId,
  onSelect,
  ariaLabel
}) => {
  const { t } = useStudyLanguage();
  const resolvedAriaLabel = ariaLabel ?? t('Chọn học kỳ', 'Select semester');
  const innerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [clipPath, setClipPath] = useState<string>('inset(0 100% 0 0 round 6px)');

  const updateClipBounds = useCallback(() => {
    const container = innerRef.current;
    const activeBtn = tabRefs.current[activeId];
    if (!container || !activeBtn) return;

    const totalWidth = container.offsetWidth;
    if (totalWidth <= 0) return;

    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    const leftPct = Math.max(0, (left / totalWidth) * 100);
    const rightInsetPct = Math.max(0, 100 - ((left + width) / totalWidth) * 100);

    setClipPath(`inset(0 ${rightInsetPct.toFixed(2)}% 0 ${leftPct.toFixed(2)}% round 6px)`);
  }, [activeId]);

  useLayoutEffect(() => {
    updateClipBounds();
  }, [updateClipBounds, items]);

  useEffect(() => {
    const container = innerRef.current;
    if (!container) return;

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        updateClipBounds();
      });
      observer.observe(container);
    }

    const handleResize = () => updateClipBounds();
    window.addEventListener('resize', handleResize);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => updateClipBounds());
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [updateClipBounds]);

  return (
    <div className="clip-tabs-shell">
      <div className="clip-tabs-inner" ref={innerRef}>
        <ul className="clip-tabs-list" role="tablist" aria-label={resolvedAriaLabel}>
          {items.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <li key={item.id} role="presentation">
                <button
                  ref={(el) => {
                    tabRefs.current[item.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className="clip-tab-btn"
                  onClick={() => onSelect(item.id)}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="clip-tab-badge tabular-nums">{item.badge}</span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Duplicated active layer clipped via CSS clip-path inset */}
        <div
          className="clip-tabs-overlay"
          style={{ clipPath }}
          aria-hidden="true"
        >
          <ul className="clip-tabs-list clip-tabs-list--active">
            {items.map((item) => (
              <li key={`active-${item.id}`}>
                <button
                  type="button"
                  tabIndex={-1}
                  className="clip-tab-btn"
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="clip-tab-badge tabular-nums">{item.badge}</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
