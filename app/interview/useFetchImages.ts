import { useCallback, useEffect, useState, useRef, Ref } from "react";

const INTERSECTION_OBSERVER_OPTIONS = {
  rootMargin: "0px",
  scrollMargin: "0px",
  threshold: 0.1,
};

const useFetchImages = ({
  containerRef,
}: {
  containerRef: Ref<HTMLDivElement>;
}) => {
  const [images, setImages] = useState<ImageData[]>([]);
  const page = useRef(1);
  const [error, setError] = useState<string | undefined>(); //eslint-disable-line

  const fetchImages = async ({ page }: { page: number }) => {
    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${page}`,
      );
      const data = await response.json();

      setImages((prevData) => [...prevData, ...data]);
    } catch {
      setError("Some error occurred while fetching images");
    }
  };

  const observerCallback = useCallback(
    ([{ isIntersecting }]: IntersectionObserverEntry[]) => {
      console.log("args", isIntersecting);
      if (isIntersecting) {
        page.current = page.current + 1;
        fetchImages({ page: page.current });
      }
    },
    [fetchImages, page],
  );

  useEffect(() => {
    let observer: undefined | IntersectionObserver;
    if (containerRef?.current) {
      observer = new IntersectionObserver(
        observerCallback,
        INTERSECTION_OBSERVER_OPTIONS,
      );

      observer.observe(containerRef?.current);
    }

    return () => {
      if (containerRef?.current && !!observer) {
        observer.unobserve(containerRef?.current);
      }
    };
  }, [observerCallback]);

  useEffect(() => {
    fetchImages({ page: 1 });
  }, []);

  return {
    images,
  };
};

export { useFetchImages };
