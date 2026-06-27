import React, { useState } from 'react';
import { Play } from 'lucide-react';

export default function FacebookVideoEmbed() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Hardcoded Facebook Video/Reel URL and Thumbnail image
  const VIDEO_URL = "https://www.facebook.com/reel/27266074289751819";
  const THUMBNAIL_URL = "/candidate_portrait.png"; // Using candidate portrait as thumbnail

  // Construct the secure Facebook Plugins IFrame source
  const encodedUrl = encodeURIComponent(VIDEO_URL);
  const embedSrc = `https://www.facebook.com/plugins/video.php?href=${encodedUrl}&show_text=0&autoplay=1&mute=0&width=560`;

  return (
    <div className="relative w-full aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 bg-black group">
      {!isPlaying ? (
        // ─── FACADE (INITIAL STATE) ───
        <div 
          className="absolute inset-0 w-full h-full cursor-pointer overflow-hidden"
          onClick={() => setIsPlaying(true)}
        >
          {/* Background Thumbnail */}
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105"
            style={{ backgroundImage: `url(${THUMBNAIL_URL})` }}
          >
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />
          </div>

          {/* Centered Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/90 backdrop-blur-sm border border-[#D4AF37]/35 shadow-2xl flex items-center justify-center relative cursor-pointer group-hover:scale-110 transition-transform duration-300 ease-out">
              {/* Outer pulsing ring using animate-ping/pulse */}
              <span className="absolute inset-0 rounded-full bg-[#006233] opacity-25 animate-ping" />
              <span className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-15 animate-pulse" />
              
              {/* Play Icon */}
              <Play className="h-8 w-8 md:h-10 md:w-10 text-[#006233] fill-[#006233] translate-x-0.5" />
            </div>
          </div>

          {/* Video Title Eyebrow (Arabic) */}
          <div className="absolute bottom-6 right-6 left-6 text-right text-white drop-shadow-md pointer-events-none select-none">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-yellow-400 font-tajawal mb-1">
              شاهد العرض التقديمي
            </p>
            <h4 className="text-lg md:text-xl font-bold font-tajawal leading-snug">
              الحملة الانتخابية للأستاذ عماد رزايقية
            </h4>
          </div>
        </div>
      ) : (
        // ─── ACTIVE PLAYBACK STATE (NATIVE FACEBOOK EMBED IFRAME) ───
        <div className="absolute inset-0 w-full h-full bg-black">
          <iframe
            src={embedSrc}
            title="Campaign Video"
            width="100%"
            height="100%"
            style={{ border: 'none', overflow: 'hidden' }}
            scrolling="no"
            frameBorder="0"
            allowFullScreen={true}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            className="w-full h-full"
          />
        </div>
      )}
    </div>
  );
}
