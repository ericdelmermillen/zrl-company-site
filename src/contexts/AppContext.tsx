"use client";

import { 
  usePathname, 
  useRouter 
} from "next/navigation";
import { 
  useState,
  useRef, 
  useEffect, 
  createContext 
} from "react";
import { 
  type ChildrenProps,
  type AppContextValue, 
} from "@/typing/interfaces";
import { addClassToDiv } from "@/utils/clientUtils";
import { NAV_CLICK_DELAY } from "@/constants/settings";

const AppContext = createContext<AppContextValue | undefined>(undefined);

const AppContextProvider = ({ children }: ChildrenProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const [ appIsLoading, setAppIsLoading ] = useState<boolean>(true);
  const [ showDropdownNav, setShowDropdownNav ] = useState<boolean>(false);

  const navLinkClickTimerRef = useRef<number | null>(null);

  const handleNavLinkClick = (href: string, isMobileView: boolean = false) => {
    const isOnHome = pathname === "/";
    const [ route, targetId ] = href.split("#");

    if (navLinkClickTimerRef.current) {
      clearTimeout(navLinkClickTimerRef.current);
    }

    if (isMobileView) {
      setShowDropdownNav(false);
    }

    if (route && !isOnHome) {
      setAppIsLoading(true);
      router.push(route); 
    }

    if (targetId) {
      navLinkClickTimerRef.current = window.setTimeout(() => {
        addClassToDiv("navbar", "hide");
        const targetElement = document.getElementById(targetId);
        targetElement?.scrollIntoView({ behavior: "smooth" });
      }, (isMobileView || (route && !isOnHome)) ? (NAV_CLICK_DELAY * 2) : 0);
    }
  };
  
  // useEffect to close the dropdown nav on scroll
  useEffect(() => {
    const clearOnScroll = () => setShowDropdownNav(false);

    window.addEventListener("scroll", clearOnScroll, { passive: true });

    return () => window.removeEventListener("scroll", clearOnScroll); 
  }, []);

  const contextValues: AppContextValue = {
    appIsLoading, 
    setAppIsLoading,
    showDropdownNav, 
    setShowDropdownNav,
    handleNavLinkClick,
  };

  return (
    <AppContext.Provider value={contextValues}>
      { children }
    </AppContext.Provider>
  );
};

export { 
  AppContext,
  AppContextProvider
};