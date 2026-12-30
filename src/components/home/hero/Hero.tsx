"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiBriefcase, FiCode, FiDatabase, FiMapPin } from "react-icons/fi";
import Typewriter from "typewriter-effect";
import Share from "./Share";

const skills = [
  { label: "Dados", icon: FiDatabase },
  { label: "Full-Stack", icon: FiCode },
  { label: "Administração", icon: FiBriefcase },
];

const roles = [
  "Analista de Dados",
  "Desenvolvedor Full-Stack",
  "Administrador",
  "Criador de Software",
];

export default function Hero() {
  const [animateText, setAnimateText] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setAnimateText(!media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  return (
    <section aria-labelledby="profile-name" className="profile-card">
      <div className="waves" aria-hidden="true">
        {Array.from({ length: 17 }, (_, i) => i * 4).map((offset) => (
          <i key={offset} style={{ top: offset }} />
        ))}
      </div>
      <Share />
      <div className="profile-avatar">
        <Image
          src="/images/wendellbonucci.jpg"
          alt="Wendell Bonucci"
          width={224}
          height={224}
          preload
        />
      </div>
      <div className="profile-copy">
        <h1 id="profile-name" className="profile-name">
          Wendell Bonucci
        </h1>
        <span className="founder-badge">Fundador do Axion Finance</span>
        <div className="profile-meta">
          <span>@srrwende.ll</span>
          <span>
            <FiMapPin size={13} aria-hidden="true" /> Fortaleza, CE
          </span>
        </div>
        <div className="profile-role">
          <span className="sr-only">{roles.join(". ")}.</span>
          <div aria-hidden="true">
            {animateText ? (
              <Typewriter
                options={{ loop: true }}
                onInit={(typewriter) => {
                  const animation = typewriter
                    .changeDelay(55)
                    .changeDeleteSpeed(30);
                  roles.forEach((role) => {
                    animation.typeString(role).pauseFor(1800).deleteAll();
                  });
                  animation.start();
                }}
              />
            ) : (
              <span>Desenvolvedor Full-Stack</span>
            )}
          </div>
        </div>
        <p className="profile-description">
          Crio software e uso dados para simplificar a rotina de pessoas e
          empresas.
        </p>
        <ul className="profile-skills" aria-label="Áreas de atuação">
          {skills.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Icon size={14} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
