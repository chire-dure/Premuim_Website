import React, { useEffect, useState } from 'react';

interface CountUpMetricProps {
  value: string;
  active: boolean;
  delayMs?: number;
  durationMs?: number;
}

interface ParsedSegment {
  type: 'number' | 'text';
  raw: string;
  target?: number;
}

function parseValueSegments(value: string): ParsedSegment[] {
  const segments: ParsedSegment[] = [];
  const regex = /(\d+)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(value)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', raw: value.slice(lastIndex, match.index) });
    }
    segments.push({
      type: 'number',
      raw: match[0],
      target: parseInt(match[0], 10),
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < value.length) {
    segments.push({ type: 'text', raw: value.slice(lastIndex) });
  }

  return segments;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({
  value,
  active,
  delayMs = 0,
  durationMs = 680,
}) => {
  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value);
      return;
    }
    if (!active) return;

    const segments = parseValueSegments(value);
    const hasNumbers = segments.some((s) => s.type === 'number');
    if (!hasNumbers) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    let timeoutId = 0;

    const startAnimation = () => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Ease-out cubic for restrained deceleration
        const eased = 1 - Math.pow(1 - t, 3);

        const nextText = segments
          .map((seg) => {
            if (seg.type === 'text' || seg.target === undefined) return seg.raw;
            const current = Math.max(1, Math.round(seg.target * eased));
            return t >= 1 ? String(seg.target) : String(current);
          })
          .join('');

        setDisplayValue(nextText);

        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      // Begin subtly at 50% rather than harsh zero jump
      const initialText = segments
        .map((seg) => {
          if (seg.type === 'text' || seg.target === undefined) return seg.raw;
          return String(Math.max(1, Math.floor(seg.target * 0.5)));
        })
        .join('');
      setDisplayValue(initialText);

      rafId = window.requestAnimationFrame(tick);
    };

    if (delayMs > 0) {
      timeoutId = window.setTimeout(startAnimation, delayMs);
    } else {
      startAnimation();
    }

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [value, active, delayMs, durationMs]);

  return (
    <span aria-label={value}>
      <span aria-hidden="true">{displayValue}</span>
    </span>
  );
};
