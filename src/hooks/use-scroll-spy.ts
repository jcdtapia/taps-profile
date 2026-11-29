"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * This hook is used to display the page url while scrolling to that specific page
 * @param sectionIds provides the list of page IDs
 */
export const useScrollSpy = ({ sectionIds }: { sectionIds: string[] }) => {
  const pathname: string = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const elements: HTMLElement[] = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer: IntersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const id: string = entry.target.id;
          const nextUrl: string = id === sectionIds[0] ? "/" : `/#${id}`;

          if (window.location.pathname + window.location.hash !== nextUrl) {
            window.history.replaceState(null, "", nextUrl);
          }
        }
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, sectionIds]);
};
