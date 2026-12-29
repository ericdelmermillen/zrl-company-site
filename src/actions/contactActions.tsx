"use server";

import { type ContactEmailResponse, type ContactEmailPayload } from "@/typing/interfaces";
import { addSubscriber } from "@/actions/subscribeActions";
import { buildContactEmailTemplate } from "@/templates/contactEmailTemplate";
import { COMPANY_NAME, FROM_EMAIL_ADDRESS } from "@/constants/company";
import { FONT_SIZE_BODY, SPACING_SMALL, TEXT_COLOR } from "@/constants/styling";
import { isValidEmail, splitOnNewLine, validatePhoneNumber } from "@/utils/utils";
import { MIN_INQUIRY_CHAR_LENGTH } from "@/constants/settings";
import { MORE_INFO_EMAIL_MESSAGE, MORE_INFO_EMAIL_SUBJECT } from "@/content/email";
import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY!;
const ADMIN_EMAIL_ADDRESS = process.env.ADMIN_EMAIL_ADDRESS!;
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

const sendContactEmail = async ({
  name,
  email,
  phone = null,
  inquiry,
  subscribe = false
}: ContactEmailPayload): Promise<ContactEmailResponse> => {
  const trimmedName = name.trim();
  const trimmedInquiry = inquiry.trim();

  const nameIsValid = trimmedName.length >= 2;
  const emailIsValid = isValidEmail(email);
  const phoneIsValid = !phone || validatePhoneNumber(phone);
  const inquiryIsValid = trimmedInquiry.length >= MIN_INQUIRY_CHAR_LENGTH;

  if (!nameIsValid || !emailIsValid || !phoneIsValid || !inquiryIsValid) {
    return { success: false, message: "Please check your details and try again." };
  }

  const notificationText = [
    `Name: ${trimmedName}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Newsletter: ${subscribe ? "Yes" : "No"}`,
    "",
    `Message:\n\n${trimmedInquiry}`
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
      html: buildContactEmailTemplate(escapeHtml(greeting), buildParagraphsHtml(paragraphs)),
      text: [greeting, ...paragraphs].join("\n\n")
    });

    if(confirmation.error) {
      console.error("Confirmation email error:", confirmation.error);
    }

    const newsletter = subscribe ? await addSubscriber(email) : undefined;

    return { 
      success: true, 
      message: "Thanks! Your message has been sent.", 
      newsletter
    };
  } catch(error) {
    console.error("Contact Email sending failed:", error);
    return { success: false, message: "Your message couldn't be sent. Please try again." };
  }
};

export { sendContactEmail };