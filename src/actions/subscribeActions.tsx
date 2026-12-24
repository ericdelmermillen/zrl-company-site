"use server";

import { type ActionResponse } from "@/typing/interfaces";
import { NEWSLETTER_SIGNUP_SUCCESS_MESSAGE } from "@/textCopy/textCopyHome";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const NEWSLETTER_CONFIRM_URL = process.env.NEWSLETTER_CONFIRM_URL!;
const BREVO_LIST_ID = parseInt(process.env.BREVO_LIST_ID ?? "", 10);
const BREVO_DOI_TEMPLATE_ID = parseInt(process.env.BREVO_DOI_TEMPLATE_ID ?? "", 10);
const BREVO_DOI_URL = "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

const addSubscriber = async (email: string): Promise<ActionResponse> => {
  try {
    const response = await fetch(BREVO_DOI_URL, {
      method: "POST",
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        includeListIds: [BREVO_LIST_ID],
        templateId: BREVO_DOI_TEMPLATE_ID,
        redirectionUrl: NEWSLETTER_CONFIRM_URL,
      }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    return { success: true, message: NEWSLETTER_SIGNUP_SUCCESS_MESSAGE };

  } catch (error) {
    console.error("Brevo signup failed:", error);
    return { success: false, message: "Something went wrong. Please try again." };
  }
};

export { addSubscriber };