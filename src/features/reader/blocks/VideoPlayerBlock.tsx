import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Play,
  Video,
} from 'lucide-react';
import type { LessonBlock } from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import { renderInlineText } from './ProseAndCalloutBlock';

type VideoBlockData = Extract<LessonBlock, { type: 'video' }>;

type ParsedVideoSource =
  | { kind: 'youtube'; videoId: string; initialStart: number }
  | { kind: 'gdrive'; fileId: string }
  | { kind: 'vimeo'; videoId: string }
  | { kind: 'native'; src: string }
  | { kind: 'iframe'; src: string }
  | { kind: 'external'; href: string };

function parseTimestampToSeconds(timeLabel: string): number {
  const clean = timeLabel.trim();
  const parts = clean.split(':').map((n) => Number.parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] ?? 0;
}

function parseTimeParam(raw: string | null): number {
  if (!raw) return 0;
  if (/^\d+$/.test(raw)) return Number.parseInt(raw, 10);
  const h = raw.match(/(\d+)h/i);
  const m = raw.match(/(\d+)m/i);
  const s = raw.match(/(\d+)s/i);
  if (h || m || s) {
    return (
      (h ? Number.parseInt(h[1], 10) * 3600 : 0) +
      (m ? Number.parseInt(m[1], 10) * 60 : 0) +
      (s ? Number.parseInt(s[1], 10) : 0)
    );
  }
  return 0;
}

function parseVideoUrl(rawUrl: string): ParsedVideoSource {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { kind: 'external', href: '' };
  }

  if (
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed) ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:video/')
  ) {
    return { kind: 'native', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();

    // YouTube: youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID, youtu.be/ID
    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id) {
        const start =
          parseTimeParam(parsed.searchParams.get('start')) ||
          parseTimeParam(parsed.searchParams.get('t'));
        return { kind: 'youtube', videoId: id, initialStart: start };
      }
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = parsed.searchParams.get('v');
      const start =
        parseTimeParam(parsed.searchParams.get('start')) ||
        parseTimeParam(parsed.searchParams.get('t'));
      if (vParam) {
        return { kind: 'youtube', videoId: vParam, initialStart: start };
      }
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        (segments[0] === 'embed' ||
          segments[0] === 'shorts' ||
          segments[0] === 'v') &&
        segments[1]
      ) {
        return { kind: 'youtube', videoId: segments[1], initialStart: start };
      }
    }

    // Google Drive: drive.google.com/file/d/ID/view -> /preview
    if (host === 'drive.google.com') {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (fileMatch && fileMatch[1]) {
        return { kind: 'gdrive', fileId: fileMatch[1] };
      }
      const openId = parsed.searchParams.get('id');
      if (openId) {
        return { kind: 'gdrive', fileId: openId };
      }
    }

    // Vimeo: vimeo.com/ID or player.vimeo.com/video/ID
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const numericId = [...segments]
        .reverse()
        .find((seg) => /^\d+$/.test(seg));
      if (numericId) {
        return { kind: 'vimeo', videoId: numericId };
      }
    }

    if (
      parsed.pathname.includes('/embed') ||
      parsed.pathname.includes('/preview')
    ) {
      return { kind: 'iframe', src: trimmed };
    }
  } catch {
    if (trimmed.startsWith('/')) {
      return { kind: 'native', src: trimmed };
    }
  }

  return { kind: 'external', href: trimmed };
}

export interface VideoPlayerBlockProps {
  block: VideoBlockData;
  isWatched: boolean;
  onToggleWatched: () => void;
}

export function VideoPlayerBlock({
  block,
  isWatched,
  onToggleWatched,
}: VideoPlayerBlockProps) {
  const { t, bi } = useStudyLanguage();
  const source = useMemo(() => parseVideoUrl(block.url), [block.url]);
  const [seekState, setSeekState] = useState<{
    seconds: number | null;
    activeLabel: string | null;
    nonce: number;
  }>({
    seconds: null,
    activeLabel: null,
    nonce: 0,
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setSeekState({ seconds: null, activeLabel: null, nonce: 0 });
  }, [block.id, block.url]);

  const displayTitle = bi(block.title, block.titleEn);
  const displayAuthorNote =
    block.authorNote || block.authorNoteEn
      ? bi(block.authorNote, block.authorNoteEn)
      : '';

  const handleSelectTimestamp = (time: string) => {
    const seconds = parseTimestampToSeconds(time);
    setSeekState((prev) => ({
      seconds,
      activeLabel: time,
      nonce: prev.nonce + 1,
    }));

    if (source.kind === 'native' && videoRef.current) {
      videoRef.current.currentTime = seconds;
      void videoRef.current.play().catch(() => undefined);
    }
  };

  const renderPlayer = () => {
    if (source.kind === 'youtube') {
      const params = new URLSearchParams({ rel: '0' });
      const effectiveStart =
        seekState.seconds !== null ? seekState.seconds : source.initialStart;
      if (effectiveStart > 0) {
        params.set('start', String(effectiveStart));
      }
      if (seekState.seconds !== null) {
        params.set('autoplay', '1');
      }
      const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(
        source.videoId
      )}?${params.toString()}`;

      return (
        <iframe
          key={`${source.videoId}-${seekState.nonce}`}
          src={embedUrl}
          title={displayTitle}
          className="lr-video-iframe"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      );
    }

    if (source.kind === 'gdrive') {
      const embedUrl = `https://drive.google.com/file/d/${encodeURIComponent(
        source.fileId
      )}/preview`;
      return (
        <iframe
          src={embedUrl}
          title={displayTitle}
          className="lr-video-iframe"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      );
    }

    if (source.kind === 'vimeo') {
      const hash =
        seekState.seconds !== null ? `#t=${seekState.seconds}s` : '';
      const auto = seekState.seconds !== null ? '?autoplay=1' : '';
      const embedUrl = `https://player.vimeo.com/video/${encodeURIComponent(
        source.videoId
      )}${auto}${hash}`;
      return (
        <iframe
          key={`${source.videoId}-${seekState.nonce}`}
          src={embedUrl}
          title={displayTitle}
          className="lr-video-iframe"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      );
    }

    if (source.kind === 'native') {
      return (
        <video
          ref={videoRef}
          src={source.src}
          controls
          preload="metadata"
          className="lr-video-native"
        />
      );
    }

    if (source.kind === 'iframe') {
      return (
        <iframe
          src={source.src}
          title={displayTitle}
          className="lr-video-iframe"
          allowFullScreen
        />
      );
    }

    return (
      <div className="lr-video-fallback">
        <Video size={28} strokeWidth={1.75} aria-hidden="true" />
        <p>{displayTitle}</p>
        {source.href ? (
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="lr-btn lr-btn--primary"
          >
            <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('Mở video bài giảng', 'Open Lecture Video')}</span>
          </a>
        ) : null}
      </div>
    );
  };

  return (
    <section className="lr-video-card lr-measure-wide">
      <div className="lr-video-header">
        <div className="lr-video-title-wrap">
          <span className="lr-video-badge" aria-hidden="true">
            <Play size={15} strokeWidth={1.85} />
          </span>
          <div className="lr-video-heading-group">
            <h3 className="lr-video-title">{renderInlineText(displayTitle)}</h3>
            {block.duration ? (
              <span className="lr-video-duration tabular-nums">
                <Clock size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>{block.duration}</span>
              </span>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          className={`lr-btn lr-btn--sm lr-btn--pill${
            isWatched ? ' lr-btn--success' : ''
          }`}
          onClick={onToggleWatched}
          aria-pressed={isWatched}
        >
          {isWatched ? (
            <>
              <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Đã xem bài giảng', 'Watched Lecture')}</span>
            </>
          ) : (
            <>
              <Circle size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Đánh dấu đã xem', 'Mark as Watched')}</span>
            </>
          )}
        </button>
      </div>

      <div className="lr-video-stage">{renderPlayer()}</div>

      {block.timestamps && block.timestamps.length > 0 ? (
        <div
          className="lr-video-timestamps"
          aria-label={t('Mốc thời gian bài giảng', 'Lecture timestamps')}
        >
          {block.timestamps.map((ts, idx) => {
            const isActive = seekState.activeLabel === ts.time;
            const tsLabel = bi(ts.label, ts.labelEn);
            return (
              <button
                key={`${ts.time}-${idx}`}
                type="button"
                className={`lr-ts-btn${isActive ? ' lr-ts-btn--active' : ''}`}
                onClick={() => handleSelectTimestamp(ts.time)}
              >
                <Play size={11.5} strokeWidth={1.85} aria-hidden="true" />
                <span className="lr-ts-time tabular-nums">{ts.time}</span>
                <span>{tsLabel}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {displayAuthorNote ? (
        <div className="lr-video-note">
          <BookOpen
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            style={{ flexShrink: 0, marginTop: '3px' }}
          />
          <span>{renderInlineText(displayAuthorNote)}</span>
        </div>
      ) : null}
    </section>
  );
}
