'use client';

import React, { useState } from 'react';
import { Settings, Tv, X, Check } from 'lucide-react';

// Definição dos tipos de canais
export interface Channel {
  id: string;
  name: string;
  url: string;
  type?: string; // 'video/youtube', 'application/x-mpegURL' ou 'video/mp4'
}

// Lista de Canais Disponíveis
export const CHANNELS: Channel[] = [
  // --- CANAIS YOUTUBE (Mais estáveis e funcionam em qualquer rede) ---
  {
    id: 'cnn-br',
    name: 'CNN Brasil (Ao Vivo)',
    url: 'https://youtu.be/_tXqvYITtlY',
    type: 'video/youtube'
  },
  {
    id: 'arte',
    name: 'ARTE.tv (Documentários/YouTube)',
    url: 'https://www.youtube.com/channel/UCMMWB1qGzHBo9F6T8EFwj9w', // Link do canal oficial
    type: 'video/youtube'
  },
  
  // --- CANAIS HLS (Podem sofrer bloqueio de CORS/Rede) ---
  {
    id: 'fox',
    name: 'LiveNOW from FOX',
    url: 'https://fox-foxnewsnow-samsungus.amagi.tv/playlist.m3u8',
    type: 'application/x-mpegURL'
  },
  {
    id: 'aljazeera',
    name: 'Al Jazeera English',
    url: 'https://live-hls-web-aje.getaj.net/AJE/index.m3u8',
    type: 'application/x-mpegURL'
  },
  {
    id: 'abc',
    name: 'ABC News Live',
    url: 'https://abcnews-streams.akamaized.net/hls/live/2023569/abcnewshudson10/master.m3u8',
    type: 'application/x-mpegURL'
  },
  
  // --- CANAL LOCAL (Fallback Seguro) ---
  {
    id: 'local',
    name: 'Vídeo Local (Loop)',
    url: '/tv_loop.mp4',
    type: 'video/mp4' 
  }
];

interface ChannelMenuProps {
  currentUrl: string;
  onSelectChannel: (channel: Channel) => void;
}

export const ChannelMenu = ({ currentUrl, onSelectChannel }: ChannelMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute top-6 right-6 z-50 flex flex-col items-end">
      
      {/* Botão de Engrenagem (Toggle) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-black/40 hover:bg-blue-600 text-white p-3 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-xl group"
        title="Trocar Canal"
      >
        {isOpen ? <X size={24} /> : <Settings size={24} className="group-hover:rotate-90 transition-transform duration-500" />}
      </button>

      {/* Painel Dropdown */}
      {isOpen && (
        <div className="mt-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 w-72 shadow-2xl animate-in slide-in-from-top-2 fade-in duration-200">
          <div className="flex items-center gap-2 mb-4 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-2">
            <Tv size={14} />
            Selecione a Fonte
          </div>

          {/* Lista com Scroll se ficar muito grande */}
          <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {CHANNELS.map((channel) => {
              const isActive = currentUrl === channel.url;
              
              return (
                <button
                  key={channel.id}
                  onClick={() => {
                    onSelectChannel(channel);
                    setIsOpen(false); // Fecha ao selecionar
                  }}
                  className={`
                    w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-between group
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  <span className="truncate pr-2">{channel.name}</span>
                  {isActive && <Check size={16} className="text-white flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-[10px] text-gray-500 text-center">
            Digital Signage v1.1
          </div>
        </div>
      )}
    </div>
  );
};