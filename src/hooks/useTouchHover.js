import { useState, useCallback } from 'react';

/**
 * useTouchHover — unified hover state for both mouse and touch devices.
 *
 * Uses pointer events (pointerenter / pointerleave) which fire on ALL
 * input types (mouse, stylus, touch) unlike CSS :hover which is unreliable
 * on touch screens.
 *
 * Usage:
 *   const { isHovered, hoverProps } = useTouchHover();
 *   <div {...hoverProps} className={isHovered ? 'hovered' : ''} />
 */
const useTouchHover = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerEnter = useCallback(() => setIsHovered(true), []);
  const handlePointerLeave = useCallback(() => setIsHovered(false), []);

  const hoverProps = {
    onPointerEnter: handlePointerEnter,
    onPointerLeave: handlePointerLeave,
  };

  return { isHovered, hoverProps };
};

export default useTouchHover;
