'use client';

import React, { useEffect, useState } from 'react';
// Removi a importação do Clock pois não usaremos mais

interface NewsItem {
  title: string;
  source?: string;
}

export const NewsTicker = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  // Estado para controlar qual manchete está sendo exibida no topo
  const [headlineIndex, setHeadlineIndex] = useState(0);

  // Busca notícias
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch('/api/news');
        const json = await res.json();
        if (json.data) setNews(json.data);
      } catch (e) {
        console.error("News error", e);
      }
    };

    fetchNews();
    const newsInterval = setInterval(fetchNews, 300 * 1000); // 5 min
    
    // Rotação da Manchete Principal a cada 20 segundos
    const rotationInterval = setInterval(() => {
        setHeadlineIndex((prev) => prev + 1);
    }, 20000); // 20.000 ms = 20 segundos

    return () => {
        clearInterval(newsInterval);
        clearInterval(rotationInterval);
    };
  }, []);

  // Dados de Fallback
  const displayNews = news.length > 0 ? news : [
    { title: "Carregando sistema de notícias em tempo real...", source: "SISTEMA" },
    { title: "Aguarde a conexão com o servidor...", source: "SISTEMA" },
    { title: "Sistema de Digital Signage Conectado.", source: "STATUS" }
  ];

  // Lógica de Rotação: Usa o operador % (módulo) para voltar ao zero quando acabar a lista
  const currentHeadline = displayNews[headlineIndex % displayNews.length];
  
  // O Ticker de baixo mostra todas as notícias
  const tickerNews = displayNews;

  return (
    <div className="absolute bottom-8 left-0 w-full z-30 px-4 md:px-12 pb-4 font-sans">
      
      {/* --- ANDAR DE CIMA: A MANCHETE ROTATIVA --- */}
      <div className="flex w-full mb-0 shadow-2xl">
        
        {/* Lado Esquerdo: Logo / Status (Sem Relógio) */}
        <div className="hidden md:flex flex-col justify-center items-center bg-[#0f172a] text-white w-24 border-r border-gray-600 p-2">
            <span className="font-black text-xs uppercase text-yellow-400 animate-pulse">AO VIVO</span>
            {/* Relógio removido daqui */}
        </div>

        {/* Centro: A Manchete Gigante */}
        <div className="flex-1 bg-white/95 backdrop-blur-md border-l-4 border-red-600 px-6 py-3 flex flex-col justify-center min-h-[90px] transition-all duration-500">
             {/* Categoria / Fonte */}
            <div className="flex items-center gap-2 mb-1">
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    DESTAQUE
                </span>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                    {currentHeadline.source || 'FONTE: GOOGLE NEWS'}
                </span>
            </div>
            {/* O Título Principal (Muda a cada 20s) */}
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 uppercase leading-none tracking-tight line-clamp-2">
                {currentHeadline.title}
            </h1>
        </div>
      </div>

      {/* --- ANDAR DE BAIXO: TICKER (Mais Lento) --- */}
      <div className="flex h-10 w-full bg-[#1e3a8a] text-white border-t-4 border-yellow-500 shadow-xl">
        
        {/* Label "PLANTÃO" */}
        <div className="bg-red-600 px-4 flex items-center justify-center min-w-[140px] relative overflow-hidden">
             <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
             <span className="font-black italic text-sm uppercase tracking-widest relative z-10">
                PLANTÃO
             </span>
        </div>

        {/* O Scroller */}
        <div className="flex-1 overflow-hidden relative flex items-center bg-gradient-to-r from-[#1e3a8a] to-[#172554]">
           <div className="absolute left-0 top-0 h-full w-4 bg-gradient-to-r from-[#1e3a8a] to-transparent z-10"></div>
           <div className="absolute right-0 top-0 h-full w-4 bg-gradient-to-l from-[#172554] to-transparent z-10"></div>

           {/* VELOCIDADE REDUZIDA: marquee_150s (Antes era 60s) */}
           <div className="whitespace-nowrap animate-[marquee_150s_linear_infinite] flex items-center">
             {[...tickerNews, ...tickerNews].map((item, index) => (
               <div key={index} className="flex items-center">
                 <span className="text-lg font-semibold px-4 uppercase tracking-wide text-gray-100">
                   {item.title}
                 </span>
                 <span className="text-yellow-400 text-lg">✦</span>
               </div>
             ))}
           </div>
        </div>
      </div>

    </div>
  );
};

export default NewsTicker;