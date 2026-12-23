"use client";

import { type ChangeEvent, type SyntheticEvent, useState } from "react";
import { type OpenModalOptions, type NumberedPageSection } from "@/typing/interfaces";
import { useAppContext, useModalContext } from "@/hooks/hooks";
import { addSubscriber } from "@/actions/subscribeActions";
import { isValidEmail, scrollToTop, staggerToastsByN } from "@/utils/utils";
import { PRIVACY_POLICY_TEXT, PRIVACY_POLICY_TITLE } from "@/textCopy/textCopyLegal";
import { toast } from "react-toastify";
import LabelledCheckbox from "@/components/LabelledCheckbox/LabelledCheckbox";
import "./Subscribe.scss";

// update private policy for Brevo
const APP_ISLOADING_DELAY = parseInt(process.env.NEXT_PUBLIC_APP_ISLOADING_DELAY || "500", 10);

const Subscribe = ({ sectionNumber }: NumberedPageSection) => {
  const { appIsLoading, setAppIsLoading } = useAppContext();
  const { handleOpenModal } = useModalContext();

  const [ initialFormCheck , setInitialFormCheck ] = useState<boolean>(false);
  const [ email, setEmail ] = useState<string>("");
  const [ emailIsValid, setEmailIsValid ] = useState<boolean>(true);
  const [ agreeToPrivacy, setAgreeToPrivacy ] = useState<boolean>(false);

  const handleEmailChange = (e?: ChangeEvent<HTMLInputElement>): boolean => {
    const emailValue: string = e ? e.target.value : email;
    const emailIsValid = isValidEmail(emailValue);

    setEmail(emailValue);
    setEmailIsValid(emailIsValid);

    return emailIsValid;
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (appIsLoading) {
      return;
    }

    setInitialFormCheck(true);

    let errors = 0;

    if (!handleEmailChange()) {
      staggerToastsByN("Email is invalid", "error", errors);
      errors++;
    }

    if (!agreeToPrivacy) {
      staggerToastsByN("Please agree to the Privacy Policy", "error", errors);
      errors++;
    }

    if(errors) {
      return;
    }

    setAppIsLoading(true);

    try {
      const { success, message } = await addSubscriber(email);

      if (!success) {
        toast.error(message);
        return;
      }

      toast.success(message);
      setEmail("");
      setEmailIsValid(true);
      setInitialFormCheck(false);
      setAgreeToPrivacy(false);
      setTimeout(() => {
        scrollToTop();
      }, APP_ISLOADING_DELAY * 2);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setAppIsLoading(false);
    }
  };
  
  const handleOpenPrivacyModal = () => {
    const modalOptions: OpenModalOptions = {
      modalType: "privacy", 
      modalTitle:  PRIVACY_POLICY_TITLE,
      modalText: PRIVACY_POLICY_TEXT,
    };

    handleOpenModal(modalOptions);
  };

  const sectionClass = sectionNumber % 2 === 0
    ? "subscribe subscribe--even"
    : "subscribe subscribe--odd";

  return (
    <div className={sectionClass}>
      <div className="subscribe__inner">

        <h2 className="subscribe__heading">
          Stay In The Loop
        </h2>
        <p className="subscribe__lead">
          Tips on automation, internal tools and modern web apps, plus the occasional project update. No spam, unsubscribe anytime.
        </p>

        <form className="subscribe__form" onSubmit={handleSubmit}>
          <div className="subscribe__form-field">

            <label htmlFor="subscribe" className="subscribe__label">
              Subscribe
            </label>

            <div className="subscribe__input-wrapper">
              <input
                id="subscribe"
                className={`subscribe__input ${initialFormCheck && !emailIsValid ? "invalid" : ""}`.trim()}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter email"
                value={email}
                onChange={handleEmailChange}
              />
              
            </div>
            <div className="subscribe__button-container">

              <button 
                className={`subscribe__submit ${!agreeToPrivacy || appIsLoading ? "disabled" : ""}`.trim()}
                type="submit"
              >
                SUBSCRIBE
              </button>

            </div>
          </div>

          <div className="subscribe__terms">
            <div className="subscribe__terms-checkbox">

              <LabelledCheckbox 
                labelId={"subscribeFormTerms"}
                labelText={"privacy policy"}
                isChecked={agreeToPrivacy}
                setIsChecked={setAgreeToPrivacy}
                isValid={initialFormCheck ? agreeToPrivacy : true}
                modalType={"privacy"}
                spanStub={"Agree to the "}
                spanLinkText={"Privacy Policy"}
                onSpanLinkClick={handleOpenPrivacyModal}
              />
            
            </div>
          </div>
          
        </form>

      </div>
    </div>
  );
};

export default Subscribe;