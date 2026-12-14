import { useCallback, useRef, useState } from "react";

// Render only the rows you can see (+ a few above and below).
// 100,000 rows in the data, ~20 <div>s in the DOM.
export function useVirtualRows(count: number, rowHeight: number, viewport: number, overscan = 4) {
  const [top, setTop] = useState(0);
  const frame = useRef(0);

  const onScroll = useCallback((e: React.UIEvent<HTMLElement>) => {
    const y = e.currentTarget.scrollTop;
    cancelAnimationFrame(frame.current); // at most one state update per frame
    frame.current = requestAnimationFrame(() => setTop(y));
  }, []);

  const first = Math.max(0, Math.floor(top / rowHeight) - overscan);
  const last = Math.min(count, Math.ceil((top + viewport) / rowHeight) + overscan);

  return {
    onScroll,
    first,
    last,
    total: count * rowHeight, // the spacer keeps the native scrollbar honest
    offset: (i: number) => i * rowHeight,
  };
}
