"use client";

import { useAppContext } from "@/hooks/hooks";
import "./IsLoading.scss";

const IsLoading = () => {
  const { appIsLoading } = useAppContext();

  return (
    <div className={`isLoading ${appIsLoading ? "show" : ""}`.trim()} />
  );
};

export default IsLoading;