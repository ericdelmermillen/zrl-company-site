import { type MouseEvent } from "react";
import { type NavItemProps } from "@/typing/interfaces";
import { isModifiedClick } from "@/utils/clientUtils";
import Link from "next/link";

const NavItem = ({ 
  itemClassName, 
  buttonClassName, 
  onClick,
  href,
  children
}: NavItemProps) => {

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) {
      return;
    }

    e.preventDefault();
    onClick(href);
  };

  return (
    <li className={itemClassName}>
      <Link
        href={href}
        className={buttonClassName}
        onClick={handleClick}
      >
        {children}
      </Link>
    </li>
  );
};

export default NavItem;