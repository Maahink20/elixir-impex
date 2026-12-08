import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useScroll } from "@react-three/drei";
import { gsap } from "gsap";

const ScrollManager = ({ section = 0, onSectionChange }) => {
  const scrollData = useScroll();
  const lastScrollPosition = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (scrollData?.fill) {
      scrollData.fill.classList.add("top-0", "absolute");
    }
  }, [scrollData]);

  useEffect(() => {
    if (!scrollData?.el) return;
    gsap.to(scrollData.el, {
      duration: 0.6,
      scrollTop: section * scrollData.el.clientHeight,
      ease: "power2.inOut",
      onStart: () => {
        isAnimating.current = true;
      },
      onComplete: () => {
        isAnimating.current = false;
      },
    });
  }, [section, scrollData]);

  useFrame(() => {
    if (!scrollData || !scrollData.scroll) return;
    if (isAnimating.current) {
      lastScrollPosition.current = scrollData.scroll.current;
      return;
    }

    const currentSection = Math.floor(
      scrollData.scroll.current * scrollData.pages
    );

    if (
      scrollData.scroll.current > lastScrollPosition.current &&
      currentSection === 0
    ) {
      onSectionChange?.(1);
    }

    if (
      scrollData.scroll.current < lastScrollPosition.current &&
      scrollData.scroll.current < 1 / scrollData.pages
    ) {
      onSectionChange?.(0);
    }

    lastScrollPosition.current = scrollData.scroll.current;
  });

  return null;
};

export default ScrollManager;
