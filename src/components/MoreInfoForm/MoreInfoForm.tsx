"use client";

import { type ChangeEvent, type SyntheticEvent, useState } from "react";
import { type CheckboxItem, type OpenModalOptions } from "@/typing/interfaces";
import { type ModalType } from "@/typing/types";
import { useAppContext, useModalContext } from "@/hooks/hooks";
import { isValidEmail, validatePhoneNumber } from "@/utils/utils";
import { scrollToTop, staggerToastsByN, } from "@/utils/clientUtils"
import { NEWSLETTER_SIGNUP_SUCCESS_MESSAGE } from "@/textCopy/textCopyHome";
import { 
  PRIVACY_POLICY_TITLE, 
  PRIVACY_POLICY_TEXT, 
  NEWSLETTER_POLICY_TITLE, 
  NEWSLETTER_POLICY_TEXT 
} from "@/textCopy/textCopyLegal";
import { sendMoreInfoEmail } from "@/actions/moreInfoActions";
import { toast } from "react-toastify";
import LabelledCheckbox from "@/components/LabelledCheckbox/LabelledCheckbox";
import "./MoreInfoForm.scss";

const APP_ISLOADING_DELAY = parseInt(process.env.NEXT_PUBLIC_APP_ISLOADING_DELAY || "500", 10);

const MoreInfoForm= () => {
  const { appIsLoading, setAppIsLoading } = useAppContext();
  const { handleOpenModal } = useModalContext();

  const [ name, setName ] = useState<string>("");
  const [ email, setEmail ] = useState<string>("");
  const [ phone, setPhone ] = useState<string>("");
  const [ inquiry, setInquiry ] = useState<string>("");

  const [ agreeToNewsletter, setAgreeToNewsletter ] = useState<boolean>(false);
  const [ agreeToPrivacy, setAgreeToPrivacy ] = useState<boolean>(false);

  const [ initialFormCheck , setInitialFormCheck ] = useState<boolean>(false);

  const nameIsValid = name.trim().length >= 2;
  const emailIsValid = isValidEmail(email);
  const phoneIsValid = !phone || validatePhoneNumber(phone);
  const inquiryIsValid = inquiry.trim().length >= 15;

  const checkboxItems: CheckboxItem[] = [
    {
      key: "agreeToTerms",
      labelId: "moreInfoFormTerms",
      labelText: "Terms",
      modalType: "privacy",
      spanStub: "Agree to our ",
      spanLinkText: "Privacy Policy",
      isChecked: agreeToPrivacy,
      setIsChecked: setAgreeToPrivacy,
      isValid: initialFormCheck ? agreeToPrivacy : true
    },
    {
      key: "agreeToNewsletter",
      labelId: "moreInfoFormNewsletter",
      labelText: "Newsletter",
      modalType: "newsletter",
      spanStub: "Subscribe to our ",
      spanLinkText: "Newsletter",
      isChecked: agreeToNewsletter,
      setIsChecked: setAgreeToNewsletter,
      isValid: true,
    },
  ];

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>)=> setName(e.target.value);
  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>)  => setPhone(e.target.value);
  const handleInquiryChange = (e: ChangeEvent<HTMLTextAreaElement>) => setInquiry(e.target.value);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setInitialFormCheck(true);
    
    let errors = 0;

    if(!emailIsValid) {
      staggerToastsByN("Email is invalid", "error", errors);
      errors++;
    };
    
    if(!nameIsValid) {
      staggerToastsByN("Name is invalid", "error", errors);
      errors++;
    };
    
    if(!phoneIsValid) {
      staggerToastsByN("Phone is invalid", "error", errors);
      errors++;
    };

    if(!inquiryIsValid) {
      staggerToastsByN("Message is invalid", "error", errors);
      errors++;
    };
    
    if(!agreeToPrivacy) {
      staggerToastsByN("Please agree to the Privacy Policy", "error", errors);
      errors++;
    };

    if(errors) {
      return;
    };

    setAppIsLoading(true);
    
    try {
      const { success, message } = await sendMoreInfoEmail({ name, email, phone, inquiry, subscribe: agreeToNewsletter });

     if (!success) {
        toast.error(message);
        return;
      }

      staggerToastsByN(message, "success", 0)

      if (agreeToNewsletter) {
        staggerToastsByN(NEWSLETTER_SIGNUP_SUCCESS_MESSAGE, "success", 1);
      }

      setName("");
      setEmail("");
      setPhone("");
      setInquiry("");
      setInitialFormCheck(false);
      setAgreeToPrivacy(false);
      setAgreeToNewsletter(false);
      setTimeout(() => {
        scrollToTop();
      }, APP_ISLOADING_DELAY * 2);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setAppIsLoading(false);
    }
  };

  const handleSetModalData = (modalType: ModalType) => {
    const isNewsletter = modalType === "newsletter";
    
    const modalOptions: OpenModalOptions = {
      modalType: modalType, 
      modalTitle: isNewsletter ? NEWSLETTER_POLICY_TITLE : PRIVACY_POLICY_TITLE,
      modalText: isNewsletter ? NEWSLETTER_POLICY_TEXT : PRIVACY_POLICY_TEXT,
    };

    handleOpenModal(modalOptions);
  };

  return (
    <article className="moreInfoForm__section">
      <form 
        name="moreInfoForm"
        className="moreInfoForm__form" 
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="moreInfoForm__fields">
          <div className="moreInfoForm__field moreInfoForm__field--name">
            <label htmlFor="moreInfoFormName" className="moreInfoForm__label">
              Name
            </label>

            <input 
              id="moreInfoFormName"
              type="text" 
              className={
                `moreInfoForm__input moreInfoForm__input--name ${
                    initialFormCheck && !nameIsValid ? "invalid" : ""}`.trim()}
              name="name"
              value={name}
              autoComplete="name"
              placeholder="Enter Name"
              onChange={handleNameChange}
            />

          </div>

          <div className="moreInfoForm__field moreInfoForm__field--email">
            <label htmlFor="moreInfoFormEmail" className="moreInfoForm__label">
              Email
            </label>

            <input
              id="moreInfoFormEmail"
              type="email" 
              className={`moreInfoForm__input moreInfoForm__input--email ${
                initialFormCheck && !emailIsValid ? "invalid" : ""}`.trim()}
              name="email"
              value={email}
              autoComplete="email"
              placeholder="Enter Email"
              onChange={handleEmailChange}
            />
          </div>

          <div className="moreInfoForm__field moreInfoForm__field--phone">
            <label htmlFor="moreInfoFormPhone" className="moreInfoForm__label">
              Phone
            </label>

            <input 
              id="moreInfoFormPhone"
              type="tel" 
              className={
                `moreInfoForm__input moreInfoForm__input--phone
                  ${initialFormCheck && !phoneIsValid ? "invalid" : ""}`.trim()} 
              autoComplete="tel"
              placeholder="Enter Phone (Optional)"
              value={phone}
              onChange={handlePhoneChange}
            />
          
          </div>
          <div className="moreInfoForm__field moreInfoForm__field--inquiry">
            <label htmlFor="moreInfoFormInquiry" className="moreInfoForm__label">
              Message
            </label>

            <textarea
              id="moreInfoFormInquiry"
              className={
                `moreInfoForm__input moreInfoForm__input--inquiry
                  ${initialFormCheck && !inquiryIsValid ? "invalid" : ""}`.trim()} 
              placeholder="Enter Message"
              value={inquiry}
              onChange={handleInquiryChange}
            />
          
          </div>
        </div>
        <div className="moreInfoForm__checkboxes">

          <div className="moreInfoForm__checkboxes-inner">

            {checkboxItems.map(({ 
              key, 
              labelId, 
              labelText, 
              isChecked, 
              setIsChecked, 
              isValid, 
              modalType, 
              spanStub,
              spanLinkText
            }) => (

              <LabelledCheckbox
                key={key}
                labelId={labelId}
                labelText={labelText}
                isChecked={isChecked}
                setIsChecked={setIsChecked}
                isValid={isValid}
                modalType={modalType}
                spanStub={spanStub}
                spanLinkText={spanLinkText}
                onSpanLinkClick={handleSetModalData}
              />

            ))}
            
          </div>
        </div>
    
        <div className="moreInfoForm__submit">
          <label htmlFor="moreInfoFormSubmit" className="moreInfoForm__label">
            Submit
          </label>
            
          <button 
            id="moreInfoFormSubmit"
            className={`moreInfoForm__submitButton ${
              !agreeToPrivacy || appIsLoading ? "disabled" : ""}`.trim()}
            type="submit"
            disabled={appIsLoading}
          >
            SUBMIT
          </button>
        </div>

      </form>
    </article>
  );
};

export default MoreInfoForm;