"use client";

import React, { useRef, useEffect, useState } from "react";

const IntersectionObserverPage = () => {
  // Create a ref to attach to the element we want to observe
  const targetRef = useRef(null);
  // State to store whether the element is currently intersecting
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    // Create a new IntersectionObserver instance
    const observer: IntersectionObserver = new IntersectionObserver(
      (entries) => {
        // The callback function is executed when the target element
        // intersects with the viewport (or root element)
        entries.forEach((entry) => {
          setIsIntersecting(entry.isIntersecting);
        });
      },
      {
        // Options for the observer
        root: null, // default is the viewport
        rootMargin: "0px", // no margin around the root
        threshold: 1, // trigger when 50% of the target is visible
      },
    );

    // Start observing the element referenced by targetRef
    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    // Cleanup function: stop observing when the component unmounts
    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current);
      }
      observer.disconnect(); // Disconnect the observer completely
    };
  }, []); // Empty dependency array ensures this effect runs only once on mount

  return (
    <div>
      <div
        style={{
          height: "100vh",
          background: "lightgray",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Scroll down to see the observed element
      </div>
      <div
        ref={targetRef} // Attach the ref to the element to be observed
        style={{
          height: "200px",
          width: "200px",
          background: isIntersecting ? "green" : "red",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "50px auto",
          transition: "background 0.3s ease-in-out",
        }}
      >
        {isIntersecting ? "In View!" : "Not In View"}
      </div>
      <div style={{ height: "100vh", background: "lightgray" }}></div>
    </div>
  );
};

export default IntersectionObserverPage;
