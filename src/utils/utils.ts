import { isValidPhoneNumber } from "libphonenumber-js";

const isValidEmail = (email: string) => {
  const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return emailRegex.test(email);
};

const validatePhoneNumber = (phoneValue: string): boolean => {
  return isValidPhoneNumber(phoneValue,"US");
};

const splitOnNewLine = (string: string) => {
  return typeof string === "string"
      ? string
          .split(/\r?\n|\\n/)
          .map(line => line.trim())
          .filter(Boolean)
      : [];
};

const normalizeCasing = (string: string | undefined): string => {
  return typeof string === "string" && string.length > 0 
    ? string[0].toUpperCase() + string.slice(1).toLowerCase()
    : "";
};

export {
  splitOnNewLine,
  normalizeCasing,
  isValidEmail,
  validatePhoneNumber
};