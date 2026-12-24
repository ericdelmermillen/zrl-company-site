"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { useAppContext } from "@/hooks/hooks";
import { scrollToTop } from "@/utils/clientUtils";
import { toast } from "react-toastify";

const APP_ISLOADING_DELAY = parseInt(process.env.NEXT_PUBLIC_APP_ISLOADING_DELAY || "500", 10);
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
    const handleLoad = () => {
      setTimeout(() => {
        setAppIsLoading(false);
      }, APP_ISLOADING_DELAY);
    };

    if (document.readyState === "complete") {
      scrollToTop();
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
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