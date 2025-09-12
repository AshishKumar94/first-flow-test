'use client';

import React, {
  useMemo,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";

/**
 * VirtualizedList — minimal, dependency‑free windowing for fixed‑row heights.
 * - Renders only ~visible items (+overscan) out of very large lists.
 * - Assumes a constant itemHeight for performance & simplicity.
 * - Keyboard and pointer scrolling supported via native scroll.
 *
 * Props:
 *  - items: T[]
 *  - itemHeight: number (px)
 *  - height: number (px) — viewport height
 *  - overscan?: number — extra rows above/below the viewport (default 5)
 *  - renderItem: (item: T, index: number) => React.ReactNode
 */

type VirtualizedListProps<T> = {
  items: T[];
  itemHeight: number;
  height: number;
  overscan?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function VirtualizedList<T>({
  items,
  itemHeight,
  height,
  overscan = 5,
  renderItem,
}: VirtualizedListProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const total = items.length;
  const viewportCount = Math.ceil(height / itemHeight);

  const onScroll = useCallback(() => {
    if (!containerRef.current) return;
    setScrollTop(containerRef.current.scrollTop);
  }, []);

  // Compute window indices
  const { startIndex, endIndex, offsetY } = useMemo(() => {
    const start = clamp(
      Math.floor(scrollTop / itemHeight) - overscan,
      0,
      Math.max(0, total - 1),
    );
    const end = clamp(
      start + viewportCount + overscan * 2 - 1,
      0,
      Math.max(0, total - 1),
    );
    const y = start * itemHeight;
    return { startIndex: start, endIndex: end, offsetY: y };
  }, [scrollTop, itemHeight, viewportCount, overscan, total]);

  // Keep scrollTop state in sync if container height changes (optional safety)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScrollTop(el.scrollTop));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      className="relative w-full overflow-auto rounded-2xl shadow-sm ring-1 ring-black/5 bg-white"
      style={{ height }}
    >
      {/* The spacer establishes the full scroll range */}
      <div style={{ height: total * itemHeight, position: "relative" }}>
        {/* The windowed items are translated down by offsetY */}
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {items.slice(startIndex, endIndex + 1).map((item, i) => {
            const index = startIndex + i;
            return (
              <div
                key={index}
                className="box-border flex items-center justify-between px-4 border-b last:border-b-0 border-gray-100"
                style={{ height: itemHeight }}
              >
                {renderItem(item, index)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Demo — 100,000 items, 20 rows visible
 */
export default function App() {
  const TOTAL = 100_000;
  const ITEM_HEIGHT = 36; // px
  const VISIBLE = 20; // rows visible
  const HEIGHT = ITEM_HEIGHT * VISIBLE;
  const OVERSCAN = 6; // tweak for smoother scrolling

  const items = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, i) => ({
        id: i + 1,
        label: `Row #${i + 1}`,
        value: Math.floor(Math.random() * 1_000_000),
      })),
    [],
  );

  const renderItem = useCallback(
    (row: { id: number; label: string; value: number }, index: number) => (
      <>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-gray-500 w-16">
            {index + 1}
          </span>
          <span className="font-medium text-gray-800">{row.label}</span>
        </div>
        <span className="text-gray-600">{row.value}</span>
      </>
    ),
    [],
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-slate-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">
          Virtualized List (No Library)
        </h1>
        <p className="text-sm text-gray-600 mb-4">
          Rendering <b>{TOTAL.toLocaleString()}</b> rows while keeping only ~
          {VISIBLE} visible (+overscan) in the DOM.
        </p>

        <div className="mb-3 text-sm text-gray-700 flex items-center gap-4">
          <span>Row height: {ITEM_HEIGHT}px</span>
          <span>Viewport rows: {VISIBLE}</span>
          <span>Overscan: {OVERSCAN}</span>
        </div>

        <VirtualizedList
          items={items}
          itemHeight={ITEM_HEIGHT}
          height={HEIGHT}
          overscan={OVERSCAN}
          renderItem={renderItem}
        />

        <Tips />
      </div>
    </div>
  );
}

function Tips() {
  return (
    <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <h2 className="font-semibold mb-2">Notes</h2>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
        <li>
          Assumes fixed <code>itemHeight</code> for simplicity. For dynamic
          heights, measure with <code>ResizeObserver</code> or use an
          index→offset map.
        </li>
        <li>
          Adjust <code>overscan</code> to balance smoothness vs. DOM nodes.
        </li>
        <li>
          Keyboard navigation works via native scroll; container is scrollable.
        </li>
        <li>
          Works with any item type—replace <code>renderItem</code> to customize
          row layout.
        </li>
        <li>
          For very large lists, keep row components pure and avoid heavy
          effects.
        </li>
      </ul>
    </div>
  );
}
