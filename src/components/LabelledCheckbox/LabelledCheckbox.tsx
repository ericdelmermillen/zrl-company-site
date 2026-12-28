import { type ChangeEvent } from "react";
import { type LabelledCheckboxProps } from "@/typing/interfaces";
import "./LabelledCheckbox.scss";

const LabelledCheckbox = ({
  labelId,
  isChecked,
  setIsChecked,
  isValid,
  modalType,
  spanStub,
  spanLinkText,
  onSpanLinkClick,
 }: LabelledCheckboxProps) => {

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setIsChecked(e.target.checked);
  const handleSpanLinkClick = () => onSpanLinkClick(modalType);

  return (
    <div className="labelledCheckbox">
      <input
        id={labelId}
        type="checkbox"
        aria-label={`${spanStub}${spanLinkText}`}
        className={`labelledCheckbox__input ${isValid ? "" : "invalid"}`.trim()}
        checked={isChecked}
        onChange={handleChange}
      />
      <span className="labelledCheckbox__text">
        <label 
          htmlFor={labelId}
          className="labelledCheckbox__label"
        >
          {spanStub}
        </label>
        <button
          className="labelledCheckbox__text-link"
          onClick={handleSpanLinkClick}
          type="button"
        >
          {spanLinkText}
        </button>
      </span>
    </div>
  );
};

export default LabelledCheckbox;