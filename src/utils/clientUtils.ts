import { type MouseEvent } from "react";
import { type ToastType } from "@/typing/types";
import { toast } from "react-toastify";

const MIN_LOADING_INTERVAL = parseInt(process.env.NEXT_PUBLIC_MIN_LOADING_INTERVAL ?? "250", 10);
const DEFAULT_NUMBER_OF_COLUMNS = 12;

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });  
  removeClassFromDiv("navbar", "hide");
};

const addClassToDiv = (divID: string, className: string) => {
  document.getElementById(divID)?.classList.add(className);
};

const removeClassFromDiv = (divID: string, className: string) => {
  document.getElementById(divID)?.classList.remove(className);
};

const isModifiedClick = (
  e: MouseEvent<HTMLElement>
) => {
  return !!(
    e?.metaKey ||
    e?.ctrlKey ||
    e?.shiftKey ||
    e?.altKey
  );
};

const staggerToastsByN = (message: string, toastType: ToastType, staggerOffset: number) => {
  setTimeout(() => {
    if (toastType === "default") {
      toast(message);
    } else {
      toast[toastType](message);
    }
  }, MIN_LOADING_INTERVAL * staggerOffset);
};

const getNumberOfColumnsByWindowWidth = (): number => {
  if (typeof window === "undefined") {
    return DEFAULT_NUMBER_OF_COLUMNS;
  }

  const windowWidth = window.innerWidth;
    return windowWidth < 320
      ? 4
      : windowWidth <= 400
      ? 5
      : windowWidth <= 500
      ? 6
      : windowWidth <= 600
      ? 7
      : windowWidth <= 700
      ? 8
      : windowWidth <= 800
      ? 9
      : windowWidth <= 900
      ? 10
      : windowWidth <= 1000
      ? 11
      : 12;

};

export {
  scrollToTop,
  addClassToDiv,
  removeClassFromDiv,
  isModifiedClick,
  staggerToastsByN,
  getNumberOfColumnsByWindowWidth
};