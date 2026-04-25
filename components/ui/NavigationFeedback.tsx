"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { usePathname } from "next/navigation";

type NavigationFeedbackContextValue = {
  startNavigation: () => void;
};

const NavigationFeedbackContext = createContext<NavigationFeedbackContextValue | null>(null);

export function NavigationFeedbackProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startNavigation = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    setIsNavigating(true);
  }, []);

  useEffect(() => {
    if (!isNavigating) {
      return;
    }

    hideTimeoutRef.current = setTimeout(() => {
      setIsNavigating(false);
      hideTimeoutRef.current = null;
    }, 220);

    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    };
  }, [pathname, isNavigating]);

  const value = useMemo(
    () => ({
      startNavigation
    }),
    [startNavigation]
  );

  return (
    <NavigationFeedbackContext.Provider value={value}>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] origin-left transition-opacity duration-200 ${
          isNavigating ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-full w-full bg-[linear-gradient(90deg,#b88b5a_0%,#e2b98f_45%,#169c51_100%)] shadow-[0_0_18px_rgba(184,139,90,0.55)] animate-[loader-sweep_1.05s_ease-in-out_infinite]" />
      </div>
      {children}
    </NavigationFeedbackContext.Provider>
  );
}

export function useNavigationFeedback() {
  const context = useContext(NavigationFeedbackContext);

  if (!context) {
    return {
      startNavigation: () => undefined
    };
  }

  return context;
}
