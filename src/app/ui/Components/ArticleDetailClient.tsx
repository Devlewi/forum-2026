/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from 'react';
//import { useTranslations } from 'next-intl';
import { formatDate, decodeHtml } from '@/app/lib/utils';
import { useRouter } from 'next/navigation'; // Import pour le retour arrière

interface ArticleDetailClientProps {
  article: any; 
  locale: string;
}

const ArticleDetailClient: React.FC<ArticleDetailClientProps> = ({ article, locale }) => {
  //const t = useTranslations("Actualites");
  const router = useRouter(); // Initialisation du router
  const [shareUrl, setShareUrl] = React.useState("");

  React.useEffect(() => {
    // Récupère l'URL côté client pour le partage
    setShareUrl(window.location.href);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert(locale === 'fr' ? "Lien copié !" : "Link copied!");
  };

  

  return (
    <article className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Bouton Retour arrière intelligent */}
        <button 
          onClick={() => router.back()} // Garde en mémoire la page (ex: page 2)
          className="group inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-[#162554] transition-all mb-12"
        >
          <i className="fa-solid fa-arrow-left-long transition-transform group-hover:-translate-x-1" />
          {locale === 'fr' ? "Retour aux articles" : "Back"}
        </button>

        <header className="mb-12">
          {/* Catégories */}
          {article.categories && Array.isArray(article.categories) && (
            <div className="flex flex-wrap gap-2 mb-6">
              {article.categories.map((cat: any, i: number) => (
                <span 
                  key={i} 
                  className="text-[10px] font-black uppercase tracking-widest text-[#C5A059] bg-[#C5A059]/10 px-3 py-1 rounded-full"
                >
                  {typeof cat === 'string' ? cat : decodeHtml(cat.name)}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#162554] mb-8 leading-tight">
            {decodeHtml(article.title)}
          </h1>

          <div className="flex items-center gap-6">
            <div className="w-12 h-[1px] bg-[#C5A059]" />
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
              {formatDate(article.date, locale)}
            </p>
          </div>
        </header>

        {/* Image à la une */}
        {article.featured_image && (
          <div className="relative aspect-video rounded-[3rem] overflow-hidden mb-16 shadow-2xl shadow-slate-200">
            <img 
              src={article.featured_image} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Corps de l'article */}
        <div className="flex flex-col gap-12">
          <div 
            className="font-serif text-lg leading-relaxed text-slate-600 
            prose prose-slate prose-headings:text-[#162554] prose-headings:font-bold
            prose-strong:text-[#162554] prose-a:text-[#C5A059] prose-img:rounded-3xl
            max-w-none mb-16"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* SECTION PARTAGE */}
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              {locale === 'fr' ? "Partager cet article" : "Share this article"}
            </p>
            
            <div className="flex items-center gap-4">
              {/* Facebook */}
              <a 
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-100 text-slate-400 hover:bg-[#162554] hover:text-white transition-all"
              >
                <i className="fa-brands fa-facebook-f text-xs" />
              </a>

              {/* X (Twitter) */}
              <a 
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-100 text-slate-400 hover:bg-[#162554] hover:text-white transition-all"
              >
                <i className="fa-brands fa-x-twitter text-xs" />
              </a>

              {/* LinkedIn */}
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-100 text-slate-400 hover:bg-[#162554] hover:text-white transition-all"
              >
                <i className="fa-brands fa-linkedin-in text-xs" />
              </a>

              {/* Bouton Copier le lien */}
              <button 
                onClick={handleCopyLink}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-100 text-slate-400 hover:bg-[#C5A059] hover:text-white transition-all"
                title={locale === 'fr' ? "Copier le lien" : "Copy link"}
              >
                <i className="fa-solid fa-link text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleDetailClient;