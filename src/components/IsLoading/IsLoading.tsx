"use client";

import { useEffect, useState } from "react";
import { useAppContext } from "@/hooks/hooks";
import { APP_ISLOADING_DELAY } from "@/constants/settings";
import "./IsLoading.scss";

const IsLoading = () => {
  const { appIsLoading } = useAppContext();

  const [ isVisible, setIsVisible ] = useState(false);
  const [ show, setShow ] = useState(false);

  // useEffect to handle visibility of isLoading
  useEffect(() => {
    let rafID: number;

    if (appIsLoading) {
      setIsVisible(true);

      rafID = requestAnimationFrame(() => {
        setShow(true);
      });

      return () => {
        cancelAnimationFrame(rafID);
      };
    }

    setShow(false);

    const timeout = setTimeout(() => {
      setIsVisible(false);
    }, APP_ISLOADING_DELAY);

    return () => {
      clearTimeout(timeout);
    };
  }, [appIsLoading]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`isLoading ${show ? "show" : ""}`}/>
  );
};

export default IsLoading;