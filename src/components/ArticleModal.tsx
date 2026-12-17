import React, {useEffect} from 'react';
import {Clock, MapPin, X} from 'lucide-react';
import {buildWhatsAppUrl, type MassageArticle, WHATSAPP_DISPLAY} from '../data/articles';
import {ArticleVisual} from './ArticleVisual';
import {WhatsAppOfficialIcon} from './BrandMark';
import {SocialShareBar} from './SocialShareBar';

interface ArticleModalProps {
  article: MassageArticle | null;
  onClose: () => void;
}

export function ArticleModal({article, onClose}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const prevTitle = document.title;
    document.title = `${article.title} | Massage Morih Casablanca`;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.title = prevTitle;
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2421]/60 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF9F6] border border-[#E6E2D8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2D8]">
          <div className="flex items-center gap-2 text-xs text-[#5A6560] truncate">
            <span className="font-semibold text-[#1B4D3E]">Annonce {article.number}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">{article.neighborhood}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’article"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6E2D8] bg-white text-[#1A2421] hover:bg-[#F3F1EC] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero visual */}
        <div className="border-b border-[#E6E2D8]">
          <ArticleVisual article={article} aspectClass="aspect-[16/9]" />
        </div>

        {/* Content body */}
        <div className="p-6 sm:p-10 space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A6560]">
              <span>Femmes uniquement</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h2
              id="modal-article-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight text-balance"
            >
              {article.title}
            </h2>

            <p className="text-base sm:text-lg text-[#45524D] leading-relaxed">
              {article.subtitle}
            </p>

            {/* Unboxed structured summary metadata */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#35443F] border-t border-[#E6E2D8]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>{article.neighborhood}, Casablanca</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span className="tabular-nums">{article.duration}</span>
              </span>
            </div>
          </header>

          {/* Highlights */}
          <div className="rounded-xl bg-[#F3F1EC] p-5 sm:p-6 border border-[#E6E2D8]">
            <h3 className="font-display text-xl font-semibold text-[#1A2421] mb-3">
              Points essentiels de ce soin
            </h3>
            <ul className="space-y-2 text-sm text-[#35443F]">
              {article.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#1B4D3E] font-semibold" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full Editorial Sections */}
          <div className="space-y-6">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#1A2421]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] sm:text-base text-[#35443F] leading-[1.75]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Direct WhatsApp Booking CTA */}
          <div className="rounded-xl bg-[#1B4D3E] text-[#FAF9F6] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="font-display text-2xl font-semibold">
                Réserver ce soin sur WhatsApp
              </p>
              <p className="text-sm text-[#FAF9F6]/80">
                Accueil &amp; déplacements exclusivement féminins à Casablanca · {WHATSAPP_DISPLAY}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(article.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#25D366] text-[#0B2B1E] font-semibold text-sm hover:bg-[#20BD5A] transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppOfficialIcon className="w-5 h-5" />
              <span>Contacter sur WhatsApp</span>
            </a>
          </div>

          {/* Social Share Bar */}
          <div className="pt-5 border-t border-[#E6E2D8]">
            <SocialShareBar article={article} />
          </div>
        </div>
      </article>
    </div>
  );
}
