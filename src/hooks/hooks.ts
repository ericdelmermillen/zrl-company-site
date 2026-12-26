"use client";

import { useState, useRef, useEffect, useContext } from "react";
import { 
  type AppContextValue, 
  type ModalContextValue, 
  type UseOutsideClickProps 
} from "@/typing/interfaces";
import { AppContext } from "@/contexts/AppContext";
import { ModalContext } from "@/contexts/ModalContext";

const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppContextProvider");
  }
  return context;
};

const useModalContext = (): ModalContextValue => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalContext must be used within a ModalContextProvider");
  }
  return context;
};

const useScrollPosition = () => {
  const [ scrollPosition, setScrollPosition ] = useState({
    scrollYPos: 0,
    prevScrollYPos: 0
  });

  // useEffect to track the current and previous scroll positions, updating at most once per frame
  useEffect(() => {
    let animationFrameId: number | undefined;

    const updateScrollPosition = () => {
      const currentScrollY = window.scrollY;
      animationFrameId = undefined;

      setScrollPosition(prev => {
        if (prev.scrollYPos === currentScrollY) {
          return prev;
        }

        return { scrollYPos: currentScrollY, prevScrollYPos: prev.scrollYPos };
      });
    };

    const handleScroll = () => {
      if (animationFrameId === undefined) {
        animationFrameId = requestAnimationFrame(updateScrollPosition);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId !== undefined) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return scrollPosition;
};

const useOutsideClick = ({
  targetRef,
  ignoredRef,
  onOutsideClick,
  componentIsActive = true,
}: UseOutsideClickProps) => {
  const handlerRef = useRef(onOutsideClick);

  useEffect(() => {
    handlerRef.current = onOutsideClick;
  }, [onOutsideClick]);

  useEffect(() => {
    if (!componentIsActive) {
      return;
    }

    const handleDocumentClick = (e: globalThis.MouseEvent) => {
      const container = targetRef.current;
      const target = e.target as HTMLElement | null;

      if (!container || !target) {
        return;
      }

      const isInside = e.composedPath().includes(container);
      const isIgnored = ignoredRef?.current?.contains(target);

      if (!isInside && !isIgnored) {
        handlerRef.current(e);
      }
    };

    window.addEventListener("click", handleDocumentClick, { capture: true });

    return () => {
      window.removeEventListener("click", handleDocumentClick, { capture: true });
    };
  }, [componentIsActive, targetRef, ignoredRef]);
};

export { 
  useAppContext,
  useModalContext,
  useScrollPosition,
  useOutsideClick,
};