"use client";

import { type ChangeEvent, type SyntheticEvent, useState, useRef, useEffect } from "react";
import { type CheckboxItem, type OpenModalOptions } from "@/typing/interfaces";
import { type ModalType } from "@/typing/types";
import { useAppContext, useModalContext } from "@/hooks/hooks";
import { APP_ISLOADING_DELAY, MIN_INQUIRY_CHAR_LENGTH } from "@/constants/settings";
import { isValidEmail, validatePhoneNumber } from "@/utils/utils";
import { scrollToTop, staggerToastsByN, } from "@/utils/clientUtils"
import { 
  PRIVACY_POLICY_TITLE, 
  PRIVACY_POLICY_TEXT, 
  NEWSLETTER_POLICY_TITLE, 
  NEWSLETTER_POLICY_TEXT 
} from "@/content/legal";
import { sendContactEmail } from "@/actions/contactActions";
import { toast } from "react-toastify";
import LabelledCheckbox from "@/components/LabelledCheckbox/LabelledCheckbox";
import "./ContactForm.scss";

const ContactForm = () => {
  const { appIsLoading, setAppIsLoading } = useAppContext();
  const { handleOpenModal } = useModalContext();

  const [ name, setName ] = useState<string>("");
  const [ email, setEmail ] = useState<string>("");
  const [ phone, setPhone ] = useState<string>("");
  const [ inquiry, setInquiry ] = useState<string>("");

  const [ agreeToNewsletter, setAgreeToNewsletter ] = useState<boolean>(false);
  const [ agreeToPrivacy, setAgreeToPrivacy ] = useState<boolean>(false);

  const [ initialFormCheck , setInitialFormCheck ] = useState<boolean>(false);

  const timeoutRefId = useRef<number | null> (null)

  const nameIsValid = name.trim().length >= 2;
  const emailIsValid = isValidEmail(email);
  const phoneIsValid = !phone || validatePhoneNumber(phone);
  const inquiryIsValid = inquiry.trim().length >= MIN_INQUIRY_CHAR_LENGTH;

  const checkboxItems: CheckboxItem[] = [
    {
      key: "agreeToTerms",
      labelId: "contactFormTerms",
      modalType: "privacy",
      spanStub: "Agree to our ",
      spanLinkText: "Privacy Policy",
      isChecked: agreeToPrivacy,
      setIsChecked: setAgreeToPrivacy,
      isValid: initialFormCheck ? agreeToPrivacy : true
    },
    {
      key: "agreeToNewsletter",
      labelId: "contactFormNewsletter",
      modalType: "newsletter",
      spanStub: "Subscribe to our ",
      spanLinkText: "Newsletter",
      isChecked: agreeToNewsletter,
      setIsChecked: setAgreeToNewsletter,
      isValid: true,
    }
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
    }
    
    if(!nameIsValid) {
      staggerToastsByN("Name is invalid", "error", errors);
      errors++;
    }
    
    if(!phoneIsValid) {
      staggerToastsByN("Phone is invalid", "error", errors);
      errors++;
    }

    if(!inquiryIsValid) {
      staggerToastsByN("Message is invalid", "error", errors);
      errors++;
    }
    
    if(!agreeToPrivacy) {
      staggerToastsByN("Please agree to the Privacy Policy", "error", errors);
      errors++;
    }

    if(errors) {
      return;
    }

    setAppIsLoading(true);
    
    try {
      const { success, message, newsletter } = await sendContactEmail({ 
        name, 
        email, 
        phone, 
        inquiry, 
        subscribe: agreeToNewsletter 
      });

     if (!success) {
        toast.error(message);
        return;
      }

      staggerToastsByN(message, "success", 0)

      if (newsletter) {
        staggerToastsByN(newsletter.message, newsletter.success 
          ? "success" 
          : "error", 1
        );
      }

      setName("");
      setEmail("");
      setPhone("");
      setInquiry("");
      setInitialFormCheck(false);
      setAgreeToPrivacy(false);
      setAgreeToNewsletter(false);

      if (timeoutRefId.current) {
        clearTimeout(timeoutRefId.current);
      }

      timeoutRefId.current = window.setTimeout(() => {
        scrollToTop();
      }, APP_ISLOADING_DELAY * 2);

    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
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

  // useEffect to clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRefId.current) {
        clearTimeout(timeoutRefId.current)
      }
    };
  }, []);

  return (
    <div className="contactForm__section">
      <form 
        name="contactForm"
        className="contactForm__form" 
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="contactForm__fields">
          <div className="contactForm__field contactForm__field--name">
            <label htmlFor="contactFormName" className="contactForm__label">
              Name
            </label>

            <input 
              id="contactFormName"
              type="text" 
              className={
                `contactForm__input contactForm__input--name ${
                    initialFormCheck && !nameIsValid ? "invalid" : ""}`.trim()}
              name="name"
              value={name}
              autoComplete="name"
              placeholder="Enter Name"
              onChange={handleNameChange}
            />

          </div>

          <div className="contactForm__field contactForm__field--email">
            <label htmlFor="contactFormEmail" className="contactForm__label">
              Email
            </label>

            <input
              id="contactFormEmail"
              type="email" 
              className={`contactForm__input contactForm__input--email ${
                initialFormCheck && !emailIsValid ? "invalid" : ""}`.trim()}
              name="email"
              value={email}
              autoComplete="email"
              placeholder="Enter Email"
              onChange={handleEmailChange}
            />
          </div>

          <div className="contactForm__field contactForm__field--phone">
            <label htmlFor="contactFormPhone" className="contactForm__label">
              Phone
            </label>

            <input 
              id="contactFormPhone"
              type="tel" 
              name="phone"
              className={
                `contactForm__input contactForm__input--phone
                  ${initialFormCheck && !phoneIsValid ? "invalid" : ""}`.trim()} 
              autoComplete="tel"
              placeholder="Enter Phone (Optional)"
              value={phone}
              onChange={handlePhoneChange}
            />
          
          </div>
          <div className="contactForm__field contactForm__field--inquiry">
            <label htmlFor="contactFormInquiry" className="contactForm__label">
              Message
            </label>

            <textarea
              id="contactFormInquiry"
              name="inquiry"
              className={
                `contactForm__input contactForm__input--inquiry
                  ${initialFormCheck && !inquiryIsValid ? "invalid" : ""}`.trim()} 
              placeholder="Enter Message"
              value={inquiry}
              onChange={handleInquiryChange}
            />
          
          </div>
        </div>
        <div className="contactForm__checkboxes">

          <div className="contactForm__checkboxes-inner">

            {checkboxItems.map(({ key, ...item }) => (

              <LabelledCheckbox
                key={key}
                {...item}
                onSpanLinkClick={handleSetModalData}
              />

            ))}
            
          </div>
        </div>
    
        <div className="contactForm__submit">
          <label htmlFor="contactFormSubmit" className="contactForm__label">
            Submit
          </label>
            
          <button 
            id="contactFormSubmit"
            className={`contactForm__submitButton ${
              !agreeToPrivacy || appIsLoading ? "disabled" : ""}`.trim()}
            type="submit"
            disabled={appIsLoading}
          >
            SUBMIT
          </button>
        </div>

      </form>
    </div>
  );
};

export default ContactForm;