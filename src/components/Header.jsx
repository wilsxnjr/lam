import React, { useState } from "react";
import logo from "../assets/logo.png";
import { MenuIcon } from "lucide-react";

const Header = () => {
  const navBar = [
    { label: "Destinos", path: "/" },
    { label: "Informações", path: "/" },
    { label: "Cargo", path: "/" },
    { label: "Serviços", path: "/" },
    { label: "Experiência", path: "/" },
  ];
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed w-full bg-white z-20">
      <div className="max-w-[1280px] m-auto p-4 flex items-center justify-between gap-6 text-sm font-medium">
        <div className="flex items-center gap-8">
          <a href="#">
            <img src={logo} alt="Logo" className="max-w-[100px]" />
          </a>
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navBar.map(({ label, path }, index) => (
                <li key={index}>
                  <a
                    href={path}
                    className="transition duration-300 hover:text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="px-4 py-2 rounded-lg hidden md:inline-block transition duration-300 hover:text-primary">
            Sign In
          </a>
          <a
            href="#"
            className="px-4 py-2 rounded-lg hidden md:inline-block bg-primary text-white"
          >
            Sign Up
          </a>
          <button
            className="block md:hidden cursor-pointer text-black"
            onClick={() => setOpen(!open)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {open && (
        <div className="w-full absolute font-medium bg-white">
          <nav className="block md:hidden  top-[72px]">
            <ul className="flex flex-col">
              {navBar.map(({ label, path }, index) => (
                <li key={index}>
                  <a
                    href={path}
                    className="transition duration-500 hover:scale-102 hover:text-white hover:bg-primary block px-4 py-2"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
