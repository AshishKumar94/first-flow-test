'use client';

import React, { useState, useEffect } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    console.log('handler is, ', handler)
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

function AutomationSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      console.log(`Triggering automation search for: ${debouncedQuery}`);
      // Simulate UiPath Orchestrator API call
      // fetch(`https://orchestrator.uipath.com/api/processes?q=${debouncedQuery}`)
    }
  }, [debouncedQuery]);

  return (
    <div className="p-4 max-w-md mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search automation processes..."
        className="w-full p-2 border rounded"
      />
    </div>
  );
}

export default AutomationSearch;
