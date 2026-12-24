"use server";

import { Resend } from "resend";
import { type ActionResponse, type SendMoreInfoEmailPayload } from "@/typing/interfaces";
import { addSubscriber } from "@/actions/subscribeActions";
import { FONT_SIZE_BODY, SPACING_SMALL, TEXT_COLOR } from "@/constants/stylingConstants";
import { MORE_INFO_EMAIL_MESSAGE, MORE_INFO_EMAIL_SUBJECT } from "@/textCopy/textCopyEmails";
import { buildMoreInfoEmailTemplate } from "@/templates/moreInfoEmailTemplate";
import { isValidEmail, splitOnNewLine, validatePhoneNumber } from "@/utils/utils";

const RESEND_API_KEY = process.env.RESEND_API_KEY!;
const FROM_EMAIL_ADDRESS = process.env.FROM_EMAIL_ADDRESS!;
const ADMIN_EMAIL_ADDRESS = process.env.ADMIN_EMAIL_ADDRESS!;
const COMPANY_NAME = process.env.NEXT_PUBLIC_COMPANY_NAME!;
const FROM = `${COMPANY_NAME} <${FROM_EMAIL_ADDRESS}>`;

const resend = new Resend(RESEND_API_KEY);

const escapeHtml = (text: string): string => {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
};

const buildParagraphsHtml = (paragraphs: string[]): string => {
  return paragraphs
    .map((paragraph, i) => `
      <p style="
        margin: 0 0 ${i < paragraphs.length - 1 ? SPACING_SMALL : "40px"} 0;
        color: ${TEXT_COLOR};
        font-size: ${FONT_SIZE_BODY};
        line-height: 1.7;
      ">${paragraph}</p>
    `)
    .join("");
};

const sendMoreInfoEmail = async ({
  name,
  email,
  phone = null,
  inquiry,
  subscribe = false
}: SendMoreInfoEmailPayload): Promise<ActionResponse> => {
  const trimmedName = name.trim();
  const trimmedInquiry = inquiry.trim();

  const inputIsValid =
    trimmedName.length >= 2 &&
    isValidEmail(email) &&
    (!phone || validatePhoneNumber(phone)) &&
    trimmedInquiry.length >= 15;

  if(!inputIsValid) {
    return { success: false, message: "Please check your details and try again." };
  }

  const notificationText = [
    `Name: ${trimmedName}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Newsletter: ${subscribe ? "Yes" : "No"}`,
    "",
    trimmedInquiry
  ].join("\n");

  const greeting = `Hi ${trimmedName.split(" ")[0]},`;
  const paragraphs = splitOnNewLine(MORE_INFO_EMAIL_MESSAGE);

  try {
    const notification = await resend.emails.send({
      from: FROM,
      to: ADMIN_EMAIL_ADDRESS,
      replyTo: email,
      subject: `New inquiry from ${trimmedName}`,
      text: notificationText
    });

    if(notification.error) {
      console.error("Notification email error:", notification.error);
      return { success: false, message: "Your message couldn't be sent. Please try again." };
    }

    const confirmation = await resend.emails.send({
      from: FROM,
      to: email,
      subject: MORE_INFO_EMAIL_SUBJECT,
      html: buildMoreInfoEmailTemplate(escapeHtml(greeting), buildParagraphsHtml(paragraphs)),
      text: [greeting, ...paragraphs].join("\n\n")
    });

    if(confirmation.error) {
      console.error("Confirmation email error:", confirmation.error);
    }

    if(subscribe) {
      const subscriber = await addSubscriber(email);

      if(!subscriber.success) {
        console.error("Newsletter signup failed:", subscriber.message);
      }
    }

    return { success: true, message: "Thanks! Your message has been sent." };
  } catch(error) {
    console.error("sendMoreInfoEmail failed:", error);
    return { success: false, message: "Your message couldn't be sent. Please try again." };
  }
};

export { sendMoreInfoEmail };