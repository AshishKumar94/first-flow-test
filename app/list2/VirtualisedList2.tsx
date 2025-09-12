"use client";

import React, {
  useRef,
  useCallback,
  useMemo,
  useState,
  type ReactElement,
} from "react";

const VirtualisedList = ({ items, height, itemHeight, overscanCount }) => {
  const itemsLength = items.length;
  const viewportCount = Math.ceil(height / itemHeight);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = useCallback(() => {
    if (!!containerRef.current) {
      console.log("scrolltop is", containerRef.current.scrollTop);
      setScrollTop(containerRef.current.scrollTop);
    }
  }, []);

  const { startIndex, endIndex, offsetY } = useMemo(() => {
    const startIndex = Math.max(
        Math.floor(scrollTop / itemHeight) - overscanCount,
        0,
      ),
      endIndex = startIndex + viewportCount + overscanCount * 2;

    return {
      startIndex,
      endIndex,
      offsetY: startIndex * itemHeight,
    };
  }, [scrollTop, viewportCount, itemHeight, overscanCount]);

  return (
    <div
      ref={containerRef}
      className="max-w-3xl mx-auto my-auto h-full bg-white border-2 overflow-auto"
      onScroll={handleScroll}
      style={{ height }}
    >
      <div style={{ height: itemsLength * itemHeight, position: "relative" }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {items.slice(startIndex, endIndex + 1).map((item, index) => {
            const listIndex = startIndex + index;
            return (
              <div
                key={listIndex}
                className="box-border flex items-center justify-between px-4 border-b last:border-b-0 border-gray-100"
                style={{ height: itemHeight }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-gray-500 w-16">
                    {listIndex + 1}
                  </span>
                  <span className="font-medium text-gray-800">
                    {item.label}
                  </span>
                </div>
                <span className="text-gray-600">{item.value}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ITEMS_COUNT = 100;
const VISIBLE_ITEMS = 20;
const ITEM_HEIGHT = 40;
const OVERSCAN_ITEMS = 5;

const items = Array(ITEMS_COUNT)
  .fill(null)
  .map((_, index) => ({
    key: `Row${index + 1}`,
    value: index + 1,
    label: `#Row${index + 1}`,
  }));

const VirtualisedListContainer = (): ReactElement => {
  const listHeight = VISIBLE_ITEMS * ITEM_HEIGHT;

  return (
    <div className="w-screen">
      <VirtualisedList
        items={items}
        itemHeight={ITEM_HEIGHT}
        height={listHeight}
        overscanCount={OVERSCAN_ITEMS}
      />
    </div>
  );
};

export default VirtualisedListContainer;
