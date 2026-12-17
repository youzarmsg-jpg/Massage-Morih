import React, {useState} from 'react';
import type {MassageArticle} from '../data/articles';

interface ArticleVisualProps {
  article: MassageArticle;
  aspectClass?: string;
}

function BotanicalPlateSvg({plate}: {plate: NonNullable<MassageArticle['botanicalPlate']>}) {
  switch (plate) {
    case 'gauthier':
      return (
        <div className="w-full h-full bg-[#F3F1EC] relative overflow-hidden flex items-center justify-center p-6">
          <svg viewBox="0 0 360 240" className="w-full h-full max-h-56" fill="none" aria-hidden="true">
            <path
              d="M90 220V110C90 60.294 130.294 20 180 20C229.706 20 270 60.294 270 110V220"
              stroke="#1B4D3E"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <path
              d="M112 220V114C112 76.445 142.445 46 180 46C217.555 46 248 76.445 248 114V220"
              stroke="#B5945B"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Orange blossom botanical sprig */}
            <path d="M180 185C180 138 180 96 180 68" stroke="#1B4D3E" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M180 136C162 128 148 114 142 98C158 100 172 114 180 136Z" fill="#1B4D3E" fillOpacity="0.14" stroke="#1B4D3E" strokeWidth="1.2" />
            <path d="M180 124C198 116 212 102 218 86C202 88 188 102 180 124Z" fill="#1B4D3E" fillOpacity="0.14" stroke="#1B4D3E" strokeWidth="1.2" />
            <circle cx="180" cy="64" r="10" fill="#FAF9F6" stroke="#B5945B" strokeWidth="1.6" />
            <circle cx="168" cy="72" r="7" fill="#FAF9F6" stroke="#B5945B" strokeWidth="1.3" />
            <circle cx="192" cy="72" r="7" fill="#FAF9F6" stroke="#B5945B" strokeWidth="1.3" />
            <circle cx="180" cy="64" r="3" fill="#B5945B" />
          </svg>
        </div>
      );
    case 'bourgogne':
      return (
        <div className="w-full h-full bg-[#EFF2F0] relative overflow-hidden flex items-center justify-center p-6">
          <svg viewBox="0 0 360 240" className="w-full h-full max-h-56" fill="none" aria-hidden="true">
            <circle cx="180" cy="120" r="82" stroke="#1B4D3E" strokeOpacity="0.18" strokeWidth="1.2" />
            <circle cx="180" cy="120" r="60" stroke="#B5945B" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" />
            {/* Fluid lymphatic wave contours */}
            <path d="M60 105C110 85 145 125 180 105C215 85 250 125 300 105" stroke="#1B4D3E" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M60 125C110 105 145 145 180 125C215 105 250 145 300 125" stroke="#B5945B" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M60 145C110 125 145 165 180 145C215 125 250 165 300 145" stroke="#1B4D3E" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'valfleuri':
      return (
        <div className="w-full h-full bg-[#F4F1EA] relative overflow-hidden flex items-center justify-center p-6">
          <svg viewBox="0 0 360 240" className="w-full h-full max-h-56" fill="none" aria-hidden="true">
            <rect x="75" y="34" width="210" height="172" rx="105" stroke="#1B4D3E" strokeOpacity="0.2" strokeWidth="1.4" />
            <path d="M180 54V186" stroke="#B5945B" strokeWidth="1.4" strokeDasharray="3 5" />
            {/* Balanced symmetrical olive leaves along spine */}
            {[82, 110, 138, 162].map((y) => (
              <g key={y}>
                <path d={`M180 ${y}C164 ${y - 6} 152 ${y - 16} 146 ${y - 26}C160 ${y - 24} 172 ${y - 14} 180 ${y}Z`} fill="#1B4D3E" fillOpacity="0.16" stroke="#1B4D3E" strokeWidth="1.1" />
                <path d={`M180 ${y}C196 ${y - 6} 208 ${y - 16} 214 ${y - 26}C200 ${y - 24} 188 ${y - 14} 180 ${y}Z`} fill="#1B4D3E" fillOpacity="0.16" stroke="#1B4D3E" strokeWidth="1.1" />
              </g>
            ))}
          </svg>
        </div>
      );
    case 'belvedere':
      return (
        <div className="w-full h-full bg-[#F5F2EB] relative overflow-hidden flex items-center justify-center p-6">
          <svg viewBox="0 0 360 240" className="w-full h-full max-h-56" fill="none" aria-hidden="true">
            {/* Moroccan octagonal star geometry frame */}
            <rect x="115" y="55" width="130" height="130" stroke="#B5945B" strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="115" y="55" width="130" height="130" transform="rotate(45 180 120)" stroke="#1B4D3E" strokeOpacity="0.25" strokeWidth="1.2" />
            <circle cx="180" cy="120" r="32" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.4" />
            <path d="M180 98C173 110 173 122 180 132C187 122 187 110 180 98Z" fill="#1B4D3E" />
            <path d="M179 132C167 128 160 119 160 109C169 112 175 120 179 132Z" fill="#B5945B" />
            <path d="M181 132C193 128 200 119 200 109C191 112 185 120 181 132Z" fill="#B5945B" />
          </svg>
        </div>
      );
    case 'domicile':
      return (
        <div className="w-full h-full bg-[#EEF2EF] relative overflow-hidden flex items-center justify-center p-6">
          <svg viewBox="0 0 360 240" className="w-full h-full max-h-56" fill="none" aria-hidden="true">
            {/* Minimalist architectural home sanctuary arch */}
            <path d="M95 190V108L180 46L265 108V190H95Z" stroke="#1B4D3E" strokeOpacity="0.28" strokeWidth="1.5" />
            <path d="M140 190V132C140 109.909 157.909 92 180 92C202.091 92 220 109.909 220 132V190" fill="#FAF9F6" stroke="#B5945B" strokeWidth="1.4" />
            <path d="M180 118C175 128 175 139 180 148C185 139 185 128 180 118Z" fill="#1B4D3E" />
            <path d="M160 158C167 163 173 165 180 165C187 165 193 163 200 158" stroke="#B5945B" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );
  }
}

export function ArticleVisual({article, aspectClass = 'aspect-[4/3]'}: ArticleVisualProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#F3F1EC]`}>
      {article.imagePath && !imgError ? (
        <img
          src={article.imagePath}
          alt={article.imageAlt || article.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : article.botanicalPlate ? (
        <BotanicalPlateSvg plate={article.botanicalPlate} />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F1EC] to-[#E6E2D8]">
          <span className="font-display text-2xl text-[#1B4D3E]">{article.number}</span>
          <span className="mt-1 text-xs text-[#5A6560]">{article.neighborhood}</span>
        </div>
      )}
    </div>
  );
}
