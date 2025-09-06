import React from "react";
import logo from "../assets/logo-2.png";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const navBar = [
    { label: "Destinos", path: "/" },
    { label: "Informações", path: "/" },
    { label: "Cargo", path: "/" },
    { label: "Serviços", path: "/" },
    { label: "Experiência", path: "/" },
  ];
  return (
    <footer className="bg-primary">
      <div className="max-w-[1280px] m-auto px-4 py-12 text-white grid grid-cols-1 md:grid-cols-2 gap-8 font-medium">
        <div className="flex flex-col gap-6">
          <a href="">
            <img src={logo} alt="Logo" className="max-w-[120px]" />
          </a>
          <p className="text-sm max-w-[50ch]">
            Linhas Aéreas de Moçambique, descubra a beleza do nosso país e
            explore o mundo numa viagem marcada por conforto, segurança e
            hospitalidade moçambicana.
          </p>
          <div className="flex items-center gap-3">
            <a href="">
              <Instagram size={20} />
            </a>
            <a href="">
              <Twitter size={20} />
            </a>
            <a href="">
              <Linkedin size={20} />
            </a>
            <a href="">
              <Github size={20} />
            </a>
          </div>
        </div>
        <div className="flex justify-start md:justify-evenly gap-8 flex-wrap">
          <div className="flex flex-col gap-6">
            <h2>Navegação</h2>
            <nav>
              <ul className="flex flex-col gap-3 text-sm">
                {navBar.map((item, index) => (
                  <li>
                    <a href={item.path}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex flex-col gap-6">
            <h2>Termos</h2>
            <nav>
              <ul className="flex flex-col gap-3 text-sm">
                <a href="">Políticas e Provacidade</a>
                <a href="">Termos de Serviço</a>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] m-auto px-4">
        <div className="border-t-1 border-white  py-6">
          <p className="text-sm font-medium text-white">
            Copyright © 2025 Wilson Jaime Machava Júnior. Todos direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
