'use client'; 

import React, { useState, useEffect, useRef } from 'react';
import VideoPlayer from '@/components/player/VideoPlayer';
import NewsTicker from '@/components/overlays/NewsTicker';
import { CloudSun, MapPin } from 'lucide-react';
// Importamos o Menu e a lista de canais criados no passo anterior
import { ChannelMenu, CHANNELS, Channel } from '@/components/ui/ChannelMenu';

export default function Home() {
  // 1. CONFIGURAÇÃO DE CANAL
  // Tenta iniciar com o vídeo 'local' (coelho/teste) para manter seu padrão atual.
  // Se não achar, pega o primeiro da lista (Fox).
  const defaultChannel = CHANNELS.find(c => c.id === 'local') || CHANNELS[0];
  const [currentChannel, setCurrentChannel] = useState<Channel>(defaultChannel);

  // 2. ESTADO DE VISIBILIDADE (Para o botão discreto)
  const [showSettings, setShowSettings] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 3. RELÓGIO
  const [time, setTime] = useState<string>('00:00');

  useEffect(() => {
    setTime(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 4. LÓGICA DE DETECÇÃO DE MOUSE
  const handleMouseMove = () => {
    // Mostra o botão imediatamente
    setShowSettings(true);

    // Limpa o timer anterior (se existir)
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // Define um novo timer para esconder após 3 segundos de inatividade
    timeoutRef.current = setTimeout(() => {
      setShowSettings(false);
    }, 3000);
  };

  return (
    <main 
      className="relative w-full h-screen overflow-hidden bg-black text-white font-sans"
      onMouseMove={handleMouseMove} // Detecta movimento em qualquer lugar da tela
    >
      
      {/* 1. VÍDEO (Dinâmico baseando na escolha do menu) */}
      <VideoPlayer 
        key={currentChannel.url} // A Key força o reload limpo ao trocar de canal
        src={currentChannel.url} 
        type={currentChannel.type} 
      />

      {/* 2. MENU DE CONFIGURAÇÃO (DISCRETO) */}
      {/* Só aparece se showSettings for true. Tem transição suave. */}
      <div className={`transition-opacity duration-500 ease-in-out ${showSettings ? 'opacity-100' : 'opacity-0'}`}>
        <ChannelMenu 
          currentUrl={currentChannel.url}
          onSelectChannel={(channel) => setCurrentChannel(channel)}
        />
      </div>

      {/* 3. OVERLAYS DO TOPO (Estáticos) */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-2 pointer-events-none">
        <div className="bg-red-600 px-3 py-1 rounded font-bold text-xs tracking-wider shadow-lg animate-pulse">
          NO AR
        </div>
        <div className="bg-black/40 px-3 py-1 rounded text-xs font-medium backdrop-blur-md uppercase tracking-wide border border-white/10">
          {currentChannel.name}
        </div>
      </div>

      <div className="absolute top-6 right-6 z-20 flex flex-col items-end gap-2 pointer-events-none">
        {/* Adicionei 'pointer-events-none' para o overlay não bloquear o clique no menu se ficarem sobrepostos, 
            mas o menu tem z-index maior (z-50) então ele ganha prioridade */}
        <div className="bg-black/40 p-3 rounded-xl backdrop-blur-md border border-white/10 flex items-center gap-4 shadow-xl">
          <div className="flex flex-col items-end">
            <span className="text-4xl font-bold leading-none tracking-tight">{time}</span>
            <div className="flex items-center gap-1 text-xs text-gray-300 uppercase">
              <MapPin size={10} />
              <span>São Paulo</span>
            </div>
          </div>
          <div className="h-10 w-px bg-white/20"></div>
          <div className="flex items-center gap-2">
            <CloudSun size={32} className="text-yellow-400" />
            <span className="text-3xl font-bold leading-none">24°</span>
          </div>
        </div>
      </div>

      {/* 4. RODAPÉ (NOTÍCIAS) */}
      <NewsTicker />

    </main>
  );
}