"use client";

import { type ChangeEvent, type SyntheticEvent, useState, useRef, useEffect } from "react";
import { type OpenModalOptions } from "@/typing/interfaces";
import { useAppContext, useModalContext } from "@/hooks/hooks";
import { addSubscriber } from "@/actions/subscribeActions";
import { APP_ISLOADING_DELAY } from "@/constants/settings";
import { isValidEmail } from "@/utils/utils";
import { PRIVACY_POLICY_TEXT, PRIVACY_POLICY_TITLE } from "@/content/legal";
import { toast } from "react-toastify";
import { scrollToTop, staggerToastsByN } from "@/utils/clientUtils";
import { subscribeHeading, subscribeLead } from "@/content/home";
import LabelledCheckbox from "@/components/LabelledCheckbox/LabelledCheckbox";
import "./Subscribe.scss";

const Subscribe = () => {
  const { appIsLoading, setAppIsLoading } = useAppContext();
  const { handleOpenModal } = useModalContext();

  const [ initialFormCheck , setInitialFormCheck ] = useState(false);
  const [ email, setEmail ] = useState("");
  const [ agreeToPrivacy, setAgreeToPrivacy ] = useState(false);

  const emailIsValid = isValidEmail(email);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);

  const timeoutIdRef = useRef<number | null>(null);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (appIsLoading) {
      return;
    }
    
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current);
    }

    setInitialFormCheck(true);

    let errors = 0;

    if (!emailIsValid) {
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
      setInitialFormCheck(false);
      setAgreeToPrivacy(false);
      
      timeoutIdRef.current = window.setTimeout(() => {
        scrollToTop();
      }, APP_ISLOADING_DELAY * 2);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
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

  // useEffect to clear the timeout
  useEffect(() => {
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current)
      }
    }
  }, []);

  return (
    <div className="subscribe">
      <div className="subscribe__inner">

        <h2 className="subscribe__heading">
          {subscribeHeading}
        </h2>
        <p className="subscribe__lead">
          {subscribeLead}
        </p>

        <form 
          name="subscribeForm"
          className="subscribe__form" 
          onSubmit={handleSubmit}
          noValidate
          >
          <div className="subscribe__form-field">

            <label htmlFor="subscribe" className="subscribe__label">
              Email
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
                disabled={appIsLoading}
              >
                SUBSCRIBE
              </button>

            </div>
          </div>

          <div className="subscribe__terms">
            <div className="subscribe__terms-checkbox">

              <LabelledCheckbox 
                labelId={"subscribeFormTerms"}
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