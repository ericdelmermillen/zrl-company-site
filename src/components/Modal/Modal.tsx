"use client";

import { useRef, useEffect } from "react";
import { useModalContext } from "@/hooks/hooks";
import { NUMBERED_LINE_REGEX } from "@/constants/regexes";
import { splitOnNewLine } from "@/utils/utils";
import "./Modal.scss";

const Modal= () => {
  
  const { 
    showModal,
    modalTitle,
    modalText,
    handleClearModal
  } = useModalContext();

  const modalTextRef = useRef<HTMLDivElement | null>(null);

  // useEffect to clear modal on esc press
  useEffect(() => {
    if (!showModal) {
      return;
    }

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClearModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal, handleClearModal]);


  // useEffect to reset the scroll position of the Modal when the modal opens
  useEffect(() => {
    if (showModal && modalTextRef.current) {
      modalTextRef.current.scrollTop = 0;
    }
  }, [showModal]);

  // useEffect to close modal on scroll
  useEffect(() => {
    if (!showModal) {
      return;
    }

    window.addEventListener("scroll", handleClearModal, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleClearModal);
    };
  }, [showModal, handleClearModal]);

  return (
    <div 
      className={`modal ${showModal ? "show" : ""}`.trim()}
      inert={!showModal}
    >
      <div className="modal__overlay" onClick={handleClearModal} />

      <div className="modal__card">
        <div className="modal__content">
          <h2 className="modal__heading">
            {modalTitle}
          </h2>

          <div
            className="modal__text"
            ref={modalTextRef}
          >
            {splitOnNewLine(modalText)
              .map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`modal__paragraph ${
                    NUMBERED_LINE_REGEX.test(paragraph)
                      ? "modal__paragraph--numbered"
                      : ""
                  }`.trim()}
                >
                  {paragraph}
                </p>
            ))}

          </div>

          <div className="modal__button-container">

            <button
              className="modal__button"
              type="button"
              onClick={handleClearModal}
            >
              OK
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Modal;