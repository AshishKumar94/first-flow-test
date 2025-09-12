"use client";

import React, { useState } from "react";

// Sample data: Nested list structure
const initialItems = [
  {
    id: 1,
    name: "Electronics",
    children: [
      {
        id: 2,
        name: "Phones",
        children: [
          { id: 3, name: "Smartphones", children: [] },
          { id: 4, name: "Accessories", children: [] },
        ],
      },
      { id: 5, name: "Laptops", children: [] },
    ],
  },
  {
    id: 6,
    name: "Clothing",
    children: [
      { id: 7, name: "Men", children: [] },
      { id: 8, name: "Women", children: [] },
    ],
  },
];

// Recursive ListItem component
function ListItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <li className="ml-4">
      <div className="flex items-center">
        {/* Toggle button: Show only if item has children */}
        {item.children && item.children.length > 0 ? (
          <button
            onClick={toggleOpen}
            className="mr-2 text-blue-500 hover:text-blue-700 focus:outline-none"
          >
            {isOpen ? "▼" : "▶"}
          </button>
        ) : (
          <span className="mr-2 w-4"></span>
        )}
        <span className="text-gray-800">{item.name}</span>
      </div>
      {/* Render children if open and children exist */}
      {isOpen && item.children && item.children.length > 0 && (
        <ul className="ml-4 mt-1">
          {item.children.map((child) => (
            <ListItem key={child.id} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

// Main NestedToggleList component
function NestedToggleList() {
  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow-md rounded-lg">
      <h1 className="text-xl font-bold mb-4">Categories</h1>
      <ul>
        {initialItems.map((item) => (
          <ListItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default NestedToggleList;
