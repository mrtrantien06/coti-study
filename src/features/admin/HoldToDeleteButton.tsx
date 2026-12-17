import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useStudyLanguage } from '../../i18n/LanguageContext';

export interface HoldToDeleteButtonProps {
  label?: string;
  holdingLabel?: string;
  ariaLabel?: string;
  holdDurationMs?: number;
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
  onConfirmDelete: () => void;
}

export const HoldToDeleteButton: React.FC<HoldToDeleteButtonProps> = ({
  label,
  holdingLabel,
  ariaLabel,
  holdDurationMs = 1200,
  size = 'md',
  disabled = false,
  className = '',
  onConfirmDelete,
}) => {
  const { t } = useStudyLanguage();
  const resolvedLabel = label ?? t('Giữ để xóa', 'Hold to Delete');
  const resolvedHoldingLabel = holdingLabel ?? t('Đang giữ...', 'Holding...');

  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const onConfirmRef = useRef(onConfirmDelete);

  useEffect(() => {
    onConfirmRef.current = onConfirmDelete;
  }, [onConfirmDelete]);

  const clearHoldTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const releaseCaptureIfNeeded = useCallback(() => {
    const btn = buttonRef.current;
    const pid = activePointerIdRef.current;
    if (btn && pid !== null) {
      try {
        if (btn.hasPointerCapture(pid)) {
          btn.releasePointerCapture(pid);
        }
      } catch {
        // Ignore if pointer already ended
      }
    }
    activePointerIdRef.current = null;
  }, []);

  const cancelHold = useCallback(() => {
    clearHoldTimer();
    releaseCaptureIfNeeded();
    setIsHolding(false);
  }, [clearHoldTimer, releaseCaptureIfNeeded]);

  const startHold = useCallback(() => {
    if (disabled) return;
    clearHoldTimer();
    setIsHolding(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      releaseCaptureIfNeeded();
      setIsHolding(false);
      onConfirmRef.current();
    }, holdDurationMs);
  }, [clearHoldTimer, disabled, holdDurationMs, releaseCaptureIfNeeded]);

  useEffect(() => {
    if (disabled && isHolding) {
      cancelHold();
    }
  }, [cancelHold, disabled, isHolding]);

  useEffect(() => {
    return () => {
      clearHoldTimer();
    };
  }, [clearHoldTimer]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (activePointerIdRef.current !== null) return;

    activePointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic events without native pointer id still proceed cleanly
    }
    startHold();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isHolding || activePointerIdRef.current !== e.pointerId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const tolerance = 18;
    const isOutside =
      e.clientX < rect.left - tolerance ||
      e.clientX > rect.right + tolerance ||
      e.clientY < rect.top - tolerance ||
      e.clientY > rect.bottom + tolerance;
    if (isOutside) {
      cancelHold();
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (activePointerIdRef.current !== null && activePointerIdRef.current !== e.pointerId) {
      return;
    }
    cancelHold();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      e.preventDefault();
      startHold();
    } else if (e.key === 'Escape' && isHolding) {
      e.preventDefault();
      cancelHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cancelHold();
    }
  };

  const displayText = isHolding ? resolvedHoldingLabel : resolvedLabel;
  const durationStyle = isHolding
    ? { transitionDuration: `${holdDurationMs}ms` }
    : undefined;

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      aria-label={
        ariaLabel ??
        t(
          `${resolvedLabel} (nhấn và giữ 1.2 giây để xác nhận)`,
          `${resolvedLabel} (press and hold 1.2 seconds to confirm)`
        )
      }
      title={t(
        `${resolvedLabel} — Nhấn và giữ 1.2 giây để xác nhận`,
        `${resolvedLabel} — Press and hold 1.2 seconds to confirm`
      )}
      data-holding={isHolding ? 'true' : 'false'}
      data-size={size}
      className={`adm-hold-delete ${className}`.trim()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={cancelHold}
      onPointerLeave={(e) => {
        if (activePointerIdRef.current === null && isHolding) {
          handlePointerEnd(e);
        }
      }}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={cancelHold}
      onContextMenu={(e) => {
        if (isHolding) e.preventDefault();
      }}
    >
      <span className="adm-hold-delete__base">
        <Trash2 size={size === 'sm' ? 14 : 15} strokeWidth={1.75} aria-hidden="true" />
        <span>{displayText}</span>
      </span>
      <span
        className="adm-hold-delete__fill"
        style={durationStyle}
        aria-hidden="true"
      >
        <Trash2 size={size === 'sm' ? 14 : 15} strokeWidth={1.75} />
        <span>{displayText}</span>
      </span>
    </button>
  );
};
