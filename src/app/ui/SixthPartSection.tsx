/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import Link from "next/link";

interface SectionSixProps {
  sectionsix: {
    titre: string;
    sous_titre: string;
    logos: string[];
  };
  lang: "fr" | "en";
}

const SixthPartSection = ({ sectionsix, lang }: SectionSixProps) => {
  if (!sectionsix) return null;

  // Dictionnaire de traduction pour les textes fixes
  const t = {
    fr: {
      becomePartner: "Devenir partenaire de l'édition 2026",
      partnerPath: "/fr/contact", // ou le lien spécifique
    },
    en: {
      becomePartner: "Become a partner for the 2026 edition",
      partnerPath: "/en/contact",
    },
  };

  const currentT = t[lang] || t.fr;

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center flex flex-col items-center justify-center w-full">
          <span className="text-[#009e60] font-black text-xs uppercase font-serif block mb-2 tracking-widest">
            {sectionsix.titre}
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-blue-950 uppercase font-serif leading-tight">
            {/* On sépare le titre si besoin, ou on l'affiche tel quel */}
            {sectionsix.sous_titre}
          </h2>

          <div className="w-12 h-1 bg-[#C5A059] mt-4 rounded-full" />
        </div>

        <br />
        <br />

        {/* LOGOS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 md:gap-16 items-center opacity-80">
          {sectionsix.logos?.map((logoUrl, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center transition-all duration-500"
            >
              <img
                src={logoUrl}
                alt={`Partner logo ${index + 1}`}
                className="max-w-[140px] h-auto grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 contrast-125"
              />
            </div>
          ))}
        </div>

        {/* CTA SECTION */}
        <div className="mt-20 text-center">
          <Link
            href={currentT.partnerPath}
            className="inline-flex items-center gap-4 group"
          >
            <span className="text-[10px] font-black uppercase font-serif text-slate-400 group-hover:text-[#009e60] transition-colors">
              {currentT.becomePartner}
            </span>
            <span className="h-[1px] w-12 bg-slate-200 group-hover:w-20 group-hover:bg-[#009e60] transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SixthPartSection;