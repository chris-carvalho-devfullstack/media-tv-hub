'use client';

import React, { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';

interface VideoPlayerProps {
  src: string;
  type?: string; 
}

const VideoPlayer = ({ src }: VideoPlayerProps) => {
  const [hasWindow, setHasWindow] = useState(false);

  // Evita erro de hidratação do Next.js
  useEffect(() => {
    setHasWindow(true);
  }, []);

  if (!hasWindow) return null;

  // --- CORREÇÃO DO TYPESCRIPT ---
  // Convertemos o ReactPlayer para 'any' para ignorar o erro falso de que "url não existe".
  // Isso resolve todos os sublinhados vermelhos de uma vez.
  const Player = ReactPlayer as any;

  // VERIFICAÇÃO: É YouTube?
  const isYoutube = src.includes('youtube.com') || src.includes('youtu.be');

  // --- MODO 1: YOUTUBE (Usa o Player com tipagem relaxada) ---
  if (isYoutube) {
    return (
      <div className="fixed inset-0 w-full h-full z-0 bg-black overflow-hidden pointer-events-none">
        {/* Wrapper com scale para cobrir bordas */}
        <div className="w-full h-full scale-110">
          <Player
            url={src}
            playing={true}
            loop={true}
            muted={true}
            width="100%"
            height="100%"
            controls={false}
            config={{
              youtube: {
                playerVars: { 
                  showinfo: 0, 
                  controls: 0, 
                  rel: 0,        
                  modestbranding: 1,
                  disablekb: 1,
                  fs: 0,
                  iv_load_policy: 3
                }
              }
            }}
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0,
              objectFit: 'cover'
            }}
          />
        </div>
        <div className="absolute inset-0 z-10 bg-transparent" />
      </div>
    );
  }

  // --- MODO 2: ARQUIVO LOCAL / MP4 (Nativo) ---
  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-black overflow-hidden">
      <video
        key={src} 
        src={src}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
};

export default VideoPlayer;