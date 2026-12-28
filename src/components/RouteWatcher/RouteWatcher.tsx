"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { useAppContext } from "@/hooks/hooks";
import { APP_ISLOADING_DELAY } from "@/constants/settings";
import { scrollToTop } from "@/utils/clientUtils";
import { toast } from "react-toastify";

const SUBSCRIBED_PARAM = "subscribed";

const Watcher = () => {
  const { setAppIsLoading } = useAppContext();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // useEffect to serve toast on clickthrough for newsletter subscription
  useEffect(() => {
    if (searchParams.get(SUBSCRIBED_PARAM) !== "1") {
      return;
    }
    
    toast.success("You're subscribed. Thanks for confirming!", { toastId: SUBSCRIBED_PARAM });
    window.history.replaceState(null, "", pathname);
  }, [pathname, searchParams]);
  
  // useEffect to turn off loading on navigation after page load
  useEffect(() => {
    let timeoutId: number | undefined;

    const handleLoad = () => {
      timeoutId = window.setTimeout(() => {
        setAppIsLoading(false);
      }, APP_ISLOADING_DELAY);
    };

    if (document.readyState === "complete") {
      scrollToTop();
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }
    
    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(timeoutId);
    };
  }, [pathname, searchParams, setAppIsLoading]);
  return null;
};

const RouteWatcher = () => {
  return (
    <Suspense fallback={null}>
      <Watcher />
    </Suspense>
  );
};

export default RouteWatcher;