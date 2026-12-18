import { type StaticImageData } from "next/image";
import { 
  type ReactNode,
  type SetStateAction, 
  type Dispatch, 
  type MouseEvent,
  type RefObject
} from "react";
import { type IconType } from "react-icons";
import { type CheckboxItemKey, type ModalType, type WallPaperVariants } from "./types";

interface AppContextValue {
  appIsLoading: boolean;
  setAppIsLoading: Dispatch<SetStateAction<boolean>>;
  scrollYPos: number;
  setScrollYPos: Dispatch<SetStateAction<number>>;
  getPrevScrollYPosValue: () => number;
  isLoggedIn: boolean;
  setIsLoggedIn: Dispatch<SetStateAction<boolean>>;
  showDropdownNav: boolean;
  setShowDropdownNav: Dispatch<SetStateAction<boolean>>;
  handleNavLinkClick: (href: string, isMobileView?: boolean) => void;
  handleClearAppState: () => void;
  handleLogoutUser: () => void;
}

interface ModalContextValue {
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>
  modalType: ModalType | null;
  setModalType: Dispatch<SetStateAction<ModalType | null>>;
  modalTitle: string; 
  setModalTitle: Dispatch<SetStateAction<string | "">>;
  modalText: string;
  setModalText: Dispatch<SetStateAction<string | "">>;
  modalInitialFormCheck: boolean;
  setModalInitialFormCheck: Dispatch<SetStateAction<boolean>>;
  modalInputs: ModalInput[] | null;
  setModalInputs: Dispatch<SetStateAction<ModalInput[] | null>>;
  modalConfirmCallback: ((inputValues?: Record<string, string>) => void) | null;
  setModalConfirmCallback: Dispatch<SetStateAction<((inputValues?: Record<string, string>) => void) | null>>;
  handleOpenModal: ({ modalType, modalTitle, modalText, inputs }: OpenModalOptions) => void;
  handleClearModal: () => void;
};

interface ChildrenProps {
  children?: ReactNode;
}

interface UseOutsideClickProps {
  targetRef: RefObject<HTMLElement | null>;
  ignoredRef?: RefObject<HTMLElement | null>;
  onOutsideClick: (event: globalThis.MouseEvent) => void;
  componentIsActive?: boolean;
}

interface NavOption {
  id: number;
  name: string;
  href: string;
}

interface NavItemProps {
  itemClassName: string;
  buttonClassName: string;
  href: string;
  onClick: (href: string) => void;
  children?: ReactNode;
}

interface ClientLinkProps {
  href: string;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  children?: ReactNode;
  scroll?: boolean;
}

interface NumberedPageSection {
  sectionNumber: number;
}

interface Social {
  name: string;
  href: string;
  Icon: IconType;
}

interface IconProps {
  className?: string;
  strokeClassName?: string;
}

interface MoreInfoText {
  titleShort: string;
  titleFull: string;
  description: string;
}

interface Bullet {
  headingShort: string;
  headingFull: string;
  blurb: string;
};

interface SolutionItem {
  img: StaticImageData | string;
  shortTitle: string;
  fullTitle: string;
  text: string;
  tag: string;
  alt: string;
};

interface CheckboxItem {
  key: CheckboxItemKey;
  labelId: string;
  labelText: string;
  modalType: ModalType;
  spanStub: string;
  spanLinkText: string;
  isChecked: boolean;
  setIsChecked: Dispatch<SetStateAction<boolean>>;
  isValid: boolean;
};

type LabelledCheckboxProps = {
  labelId: string;
  labelText: string;
  isChecked: boolean;
  setIsChecked: (value: boolean) => void;
  isValid: boolean;
  modalType: ModalType;
  spanStub:  string;
  spanLinkText: string;
  onSpanLinkClick: (modalType: ModalType) => void;
};

interface Detail {
  heading: string;
  lead: string;
  bullets: Bullet[];
  img: StaticImageData;
  imgDesc: string;
}

interface DetailProps extends Detail {
  idx: number;
}

interface ExpertiseItem {
  Icon: IconType;
  iconClassModifier: string;
  name: string;
  desc: string;
}

interface ModalInput {
  id: string;
  label: string;
  placeholder: string;
  onChange: () => boolean;
  ref: RefObject<HTMLInputElement | null>;
}

interface OpenModalOptions {
  modalType: ModalType;
  modalTitle: string;
  modalText: string;
  inputs?: ModalInput[] | null;
}

interface SendMoreInfoEmailPayload {
  name: string;
  email: string;
  phone?: string | null;
}

interface ActionResponse {
  success: boolean;
  message?: string;
  hasSubscribed: boolean;
  error?: string;
}

interface WallPaperProps {
  variant?: WallPaperVariants;
}

interface WallPaperRowProps {
  rowClassName: string;
  itemClassName: string;
  iconClassName: string;
  rowIcons: IconType[];
}

interface ShowHidePasswordProps {
  handleTogglePasswordVisibility: () => void;
  showPassword: boolean;
};

interface AuthCredentials {
  email?: string;
  password?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  userId?: number;
}

export {
  type AppContextValue,
  type ModalContextValue,
  type ChildrenProps,
  type UseOutsideClickProps,
  type NavOption,
  type NavItemProps,
  type NumberedPageSection,
  type ClientLinkProps,
  type Social,
  type IconProps,
  type MoreInfoText,
  type Bullet,
  type SolutionItem,
  type CheckboxItem,
  type LabelledCheckboxProps,
  type Detail,
  type DetailProps,
  type ExpertiseItem,
  type ModalInput,
  type OpenModalOptions,
  type SendMoreInfoEmailPayload,
  type ActionResponse,
  type WallPaperProps,
  type WallPaperRowProps,
  type ShowHidePasswordProps,
  type AuthCredentials,
  type AuthResponse,
};