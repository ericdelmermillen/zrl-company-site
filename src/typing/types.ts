type CheckboxItemKey = "agreeToNewsletter" | "agreeToPrivacy" | "agreeToTerms";
type ColorMode = "dark" | "light";
type ModalConfirmCallback = (inputValues?: Record<string, string>) => void;
type ModalType = "newsletter" | "privacy" | "sendTest";
type ToastType = "default" | "error" | "info" | "success" | "warning";
type WallPaperVariants = "admin" | "default" | "login" | "not-found" ;

export { 
  type CheckboxItemKey,
  type ColorMode,
  type ModalConfirmCallback,
  type ModalType,
  type ToastType,
  type WallPaperVariants
};