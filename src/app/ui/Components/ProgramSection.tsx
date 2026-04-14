"use client";

import React, { useState } from 'react';

// Définition de la structure d'une séquence
export interface Sequence {
  id: string;
  title: string;
  tag: string;
  description: string | string[];
  footer: string;
  bgColor: string; // Reçoit désormais un Hexa ex: #C5A059
  hoverShadow: string; // Reçoit désormais un Hexa ex: #C5A059
}

interface ProgramSectionProps {
  title?: string;
  subtitle?: string;
  details_badge?: string;
  data: Sequence[];
}

const ProgramSection: React.FC<ProgramSectionProps> = ({ 
  title = "Le Programme de l'Excellence", 
  subtitle = "Quatre étapes stratégiques pour catalyser la transformation économique.", 
  details_badge = "La Structure du Programme.",
  data 
}) => {
  // État pour gérer l'ombre dynamique au survol par index
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mt-[-50px] lg:mt-[-50px]">    
        
        {/* Header dynamique */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[2px] bg-[#C5A059]" />
            <span className="text-[12px] lg:text-[16px] font-black uppercase font-serif tracking-widest text-[#C5A059]">
              {details_badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#162554] mb-6">
            {title}
          </h2>
          <p className="text-slate-500 font-serif text-lg leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Grille de Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((item, index) => (
            <div 
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              /* CORRECTION : On utilise style pour bgColor 
                 et une ombre dynamique calculée en JS 
              */
              style={{ 
                backgroundColor: item.bgColor,
                boxShadow: hoveredIndex === index 
                  ? `0 20px 40px ${item.hoverShadow}66` // 66 ajoute 40% d'opacité à l'ombre
                  : '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
              }}
              className="group rounded-[2rem] p-8 flex flex-col h-full transition-all duration-500 hover:-translate-y-2 border border-white/10"
            >
              <div className="mb-8 flex justify-between items-start">
                <span className="text-4xl font-serif font-bold text-white/20">
                  {item.id}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-[9px] font-black text-white uppercase tracking-tighter">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-4 leading-tight">
                {item.title}
              </h3>

              <div className="flex-grow mb-8">
                {Array.isArray(item.description) ? (
                  <div className="space-y-2">
                    {item.description.map((point, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/80 text-[11px] font-serif">
                        <div className="w-1 h-1 rounded-full bg-white/40" />
                        {point}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/80 text-sm font-serif leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="pt-6 border-t border-white/20 mt-auto">
                <span className="text-white text-[10px] font-bold uppercase tracking-widest">
                  {item.footer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;