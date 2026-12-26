"use client";

import { useScrollPosition } from "@/hooks/hooks";
import DropdownNav from "@/components/DropdownNav/DropdownNav";
import Nav from "@/components/Nav/Nav";
import "./Navbar.scss";

const Navbar = () => {
  const { scrollYPos, prevScrollYPos }  = useScrollPosition();
  const navIsHidden = prevScrollYPos < scrollYPos && scrollYPos > 50;

  return (
    <header id="navbar" className={`navbar ${navIsHidden ? "hide" : ""}`.trim()}>
      <Nav />
      <DropdownNav />
    </header>
  );
};

export default Navbar;