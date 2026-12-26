"use client";

import { 
  type ChildrenProps, 
  type ModalContextValue,
  type OpenModalOptions
} from "@/typing/interfaces";
import { useState, useRef, useEffect, createContext } from "react";
import { type ModalType } from "@/typing/types";
import { MIN_LOADING_INTERVAL } from "@/constants/settings";

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

const ModalContextProvider = ({ children }: ChildrenProps) => {
  const [ showModal, setShowModal ] = useState<boolean>(false);
  const [ modalType, setModalType ] = useState<ModalType | null>(null);
  const [ modalTitle, setModalTitle ] = useState<string>("");
  const [ modalText, setModalText ] = useState<string>("");

  const modalTimeoutRef = useRef<number | null>(null);

  const handleOpenModal = ({ 
    modalType, 
    modalTitle, 
    modalText, 
  }: OpenModalOptions) => {
    if (modalTimeoutRef.current !== null) {
      clearTimeout(modalTimeoutRef.current);
      modalTimeoutRef.current = null;
    }

    setShowModal(true);
    setModalType(modalType);
    setModalTitle(modalTitle);
    setModalText(modalText);
  };

  const handleClearModal = (): void => {
    if (modalTimeoutRef.current !== null) {
      clearTimeout(modalTimeoutRef.current);
    }
    
    setShowModal(false);
    
    modalTimeoutRef.current = window.setTimeout(() => {
      setModalTitle("");
      setModalText("");
      setModalType(null);
      modalTimeoutRef.current = null;
    }, MIN_LOADING_INTERVAL);
  };

  // useEffect to clear timeout on unmount
  useEffect(() => {
    return () => {
      if (modalTimeoutRef.current !== null) {
        clearTimeout(modalTimeoutRef.current);
      }
    };
  }, []);

  const contextValues: ModalContextValue ={
    showModal, 
    modalType, 
    modalTitle, 
    modalText, 
    handleOpenModal,
    handleClearModal,
  };

  return (
    <ModalContext.Provider value={contextValues}>
      {children}
    </ModalContext.Provider>
  );
};

export {
  ModalContext,
  ModalContextProvider
};