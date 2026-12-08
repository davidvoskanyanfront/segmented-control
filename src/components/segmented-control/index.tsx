import {
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import {
  SegmentedControlLabel,
  SegmentedControlOption,
  SegmentedControlThumb,
  SegmentedControlTrack,
} from './styles';

export type SegmentedControlSize = 'medium' | 'small';

export interface SegmentedControlProps<T extends string | number> {
  items: readonly T[];
  activeKey: T;
  onChange: (key: T) => void;
  renderLabel?: (item: T) => ReactNode;
  /** Keeps the thumb position between remounts (e.g. tabs that switch routes), so it slides instead of jumping. */
  persistKey?: string;
  size?: SegmentedControlSize;
  'aria-label'?: string;
}

interface ThumbGeometry {
  readonly left: number;
  readonly width: number;
}

const thumbCache = new Map<string, ThumbGeometry>();

const isSameGeometry = (a: ThumbGeometry | null, b: ThumbGeometry) =>
  a?.left === b.left && a?.width === b.width;

/**
 * Segmented control with a single animated thumb: options stay in place,
 * the highlight slides to the selected one and follows layout changes.
 */
export const SegmentedControl = <T extends string | number>({
  items,
  activeKey,
  onChange,
  renderLabel = (item: T): ReactNode => item,
  persistKey,
  size = 'medium',
  'aria-label': ariaLabel,
}: SegmentedControlProps<T>) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef(new Map<T, HTMLButtonElement>());
  // No thumb before the first measurement: a freshly mounted thumb must not slide in from zero.
  const [thumb, setThumb] = useState<ThumbGeometry | null>(() =>
    persistKey ? (thumbCache.get(persistKey) ?? null) : null
  );
  const itemsKey = items.join('\u0000');

  const measure = useCallback(
    (key: T) => {
      const option = optionRefs.current.get(key);
      if (!option) return;

      const next = { left: option.offsetLeft, width: option.offsetWidth };
      if (persistKey) thumbCache.set(persistKey, next);
      setThumb((current) => (isSameGeometry(current, next) ? current : next));
    },
    [persistKey]
  );

  useLayoutEffect(() => {
    // Force layout so the CSS transition starts from the current position after mount.
    thumbRef.current?.getBoundingClientRect();
    measure(activeKey);
  }, [itemsKey, measure, activeKey]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => measure(activeKey));
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, activeKey]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (step === 0) return;

    event.preventDefault();
    const next = items[(items.indexOf(activeKey) + step + items.length) % items.length];
    if (next === undefined) return;

    onChange(next);
    optionRefs.current.get(next)?.focus();
  };

  return (
    <SegmentedControlTrack
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      $size={size}
      onKeyDown={handleKeyDown}>
      {thumb && (
        <SegmentedControlThumb ref={thumbRef} aria-hidden $left={thumb.left} $width={thumb.width} />
      )}
      {items.map((item) => {
        const isActive = item === activeKey;

        return (
          <SegmentedControlOption
            key={item}
            ref={(node) => {
              if (node) optionRefs.current.set(item, node);
              else optionRefs.current.delete(item);
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            $active={isActive}
            $size={size}
            onClick={() => !isActive && onChange(item)}>
            <SegmentedControlLabel $active={isActive}>{renderLabel(item)}</SegmentedControlLabel>
          </SegmentedControlOption>
        );
      })}
    </SegmentedControlTrack>
  );
};
