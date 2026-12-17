import React, {useState} from 'react';
import {Check, Link2, Share2} from 'lucide-react';
import type {MassageArticle} from '../data/articles';
import {WhatsAppOfficialIcon} from './BrandMark';

interface SocialShareBarProps {
  article: MassageArticle;
  compact?: boolean;
}

export function SocialShareBar({article, compact = false}: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}#annonce-${article.slug}`;
  };

  const shareText = `${article.title} — Massage Morih (Casablanca, uniquement pour femmes)`;

  const handleOpenShare = (network: 'whatsapp' | 'facebook' | 'x' | 'linkedin' | 'telegram') => {
    const url = getShareUrl();
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(`${shareText}\n${url}`);
    const encodedTitle = encodeURIComponent(article.title);

    let target = '';
    switch (network) {
      case 'whatsapp':
        target = `https://wa.me/?text=${encodedText}`;
        break;
      case 'facebook':
        target = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
        break;
      case 'x':
        target = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodedUrl}`;
        break;
      case 'linkedin':
        target = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case 'telegram':
        target = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(shareText)}`;
        break;
    }

    const link = document.createElement('a');
    link.href = target;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: shareText,
          url
        });
      } catch {
        // User dismissed native share sheet
      }
    } else {
      handleCopyLink();
    }
  };

  const btnBase = compact
    ? 'inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] text-[#35443F] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]'
    : 'inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E6E2D8] bg-white text-xs font-medium text-[#1A2421] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0';

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Partager cette annonce sur les réseaux sociaux">
      {!compact && (
        <span className="text-xs font-medium text-[#5A6560] mr-1 whitespace-nowrap">
          Partager l’annonce :
        </span>
      )}

      {/* WhatsApp Share */}
      <button
        type="button"
        onClick={() => handleOpenShare('whatsapp')}
        title="Partager sur WhatsApp"
        aria-label="Partager sur WhatsApp"
        className={`${btnBase} hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#128C7E]`}
      >
        <WhatsAppOfficialIcon className="w-4 h-4 text-[#25D366] shrink-0" />
        {!compact && <span>WhatsApp</span>}
      </button>

      {/* Facebook Share */}
      <button
        type="button"
        onClick={() => handleOpenShare('facebook')}
        title="Partager sur Facebook"
        aria-label="Partager sur Facebook"
        className={`${btnBase} hover:border-[#1877F2] hover:bg-[#1877F2]/10 hover:text-[#1877F2]`}
      >
        <svg className="w-4 h-4 text-[#1877F2] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
        {!compact && <span>Facebook</span>}
      </button>

      {/* X / Twitter Share */}
      <button
        type="button"
        onClick={() => handleOpenShare('x')}
        title="Partager sur X"
        aria-label="Partager sur X"
        className={`${btnBase} hover:border-[#1A2421] hover:bg-[#1A2421]/5 hover:text-[#1A2421]`}
      >
        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        {!compact && <span>X</span>}
      </button>

      {/* LinkedIn Share */}
      <button
        type="button"
        onClick={() => handleOpenShare('linkedin')}
        title="Partager sur LinkedIn"
        aria-label="Partager sur LinkedIn"
        className={`${btnBase} hover:border-[#0A66C2] hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]`}
      >
        <svg className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
        {!compact && <span>LinkedIn</span>}
      </button>

      {/* Telegram Share */}
      <button
        type="button"
        onClick={() => handleOpenShare('telegram')}
        title="Partager sur Telegram"
        aria-label="Partager sur Telegram"
        className={`${btnBase} hover:border-[#229ED9] hover:bg-[#229ED9]/10 hover:text-[#229ED9]`}
      >
        <svg className="w-4 h-4 text-[#229ED9] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.99 1.27-5.62 3.72-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.98-1.73 6.64-2.88 7.97-3.44 3.79-1.58 4.58-1.85 5.1-1.86.11 0 .37.03.53.16.14.11.18.26.19.37.02.1.02.27 0 .38z" />
        </svg>
        {!compact && <span>Telegram</span>}
      </button>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        title="Copier le lien de l’annonce"
        aria-label="Copier le lien de l’annonce"
        className={`${btnBase} ${
          copied
            ? 'border-[#1B4D3E] bg-[#1B4D3E] text-white'
            : 'hover:border-[#1B4D3E] hover:bg-[#1B4D3E]/5 hover:text-[#1B4D3E]'
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Link2 className="w-3.5 h-3.5 shrink-0" />}
        {!compact && <span>{copied ? 'Lien copié' : 'Copier'}</span>}
      </button>

      {/* Native Share on supported devices */}
      {!compact && typeof navigator !== 'undefined' && 'share' in navigator && (
        <button
          type="button"
          onClick={handleNativeShare}
          title="Partager via votre appareil"
          aria-label="Partager via votre appareil"
          className={`${btnBase} hover:border-[#B5945B] hover:bg-[#B5945B]/10`}
        >
          <Share2 className="w-3.5 h-3.5 text-[#B5945B] shrink-0" />
          <span>Plus</span>
        </button>
      )}
    </div>
  );
}
