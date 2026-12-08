import { styled } from 'styled-components';

import { SegmentedControlSize } from './index';

const HEIGHT: Record<SegmentedControlSize, number> = { medium: 36, small: 24 };
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface SegmentedControlTrackProps {
  $size: SegmentedControlSize;
}

export const SegmentedControlTrack = styled.div<SegmentedControlTrackProps>`
  position: relative;
  display: flex;
  width: 100%;
  min-height: ${({ $size }) => HEIGHT[$size]}px;
  border-radius: 12px;
  background: var(--segmented-track, #f1f2f4);
  overflow: hidden;
  isolation: isolate;
`;

interface SegmentedControlThumbProps {
  $left: number;
  $width: number;
}

/**
 * The only highlight: options stay in place while the thumb slides to the selected one.
 * Geometry goes through inline style, so styled-components does not generate a class per position.
 */
export const SegmentedControlThumb = styled.span.attrs<SegmentedControlThumbProps>(
  ({ $left, $width }) => ({
    style: { width: `${$width}px`, transform: `translateX(${$left}px)` },
  })
)`
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 12px;
  background: var(--segmented-thumb, #ffffff);
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%);
  transition:
    transform 280ms ${EASING},
    width 280ms ${EASING};
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

interface SegmentedControlOptionProps {
  $active: boolean;
  $size: SegmentedControlSize;
}

/** `medium` options size to content and share free space; `small` options are equal but never narrower than their label. */
export const SegmentedControlOption = styled.button<SegmentedControlOptionProps>`
  position: relative;
  z-index: 1;
  display: flex;
  flex: ${({ $size }) => ($size === 'small' ? '1 1 0' : '1 1 auto')};
  align-items: center;
  justify-content: center;
  min-width: ${({ $size }) => ($size === 'small' ? 'auto' : '0')};
  min-height: ${({ $size }) => HEIGHT[$size]}px;
  padding: ${({ $size }) => ($size === 'small' ? '2px 8px' : '8px 12px')};
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--segmented-text, #111827);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: ${({ $active }) => ($active ? 'default' : 'pointer')};
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--segmented-focus, #2563eb);
    outline-offset: -2px;
  }
`;

interface SegmentedControlLabelProps {
  $active: boolean;
}

export const SegmentedControlLabel = styled.span<SegmentedControlLabelProps>`
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: ${({ $active }) => ($active ? 1 : 0.55)};
  transition: opacity 200ms ease;
`;
