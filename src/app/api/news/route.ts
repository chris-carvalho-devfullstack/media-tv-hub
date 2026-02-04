import { NextResponse } from 'next/server';
import { XMLParser } from 'fast-xml-parser';

// Mantemos o Edge Runtime para performance máxima na Cloudflare
export const runtime = 'edge';
export const revalidate = 300; // Cache de 5 minutos

export async function GET() {
  try {
    // 1. URL do Feed (Google News Brasil - Tecnologia)
    const FEED_URL = 'https://news.google.com/rss/search?q=tecnologia+brasil&hl=pt-BR&gl=BR&ceid=BR:pt-419';

    // 2. Busca os dados usando o fetch nativo do Edge
    const response = await fetch(FEED_URL);
    const xmlText = await response.text();

    // 3. Converte XML para JSON
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_"
    });
    const result = parser.parse(xmlText);

    // 4. Navega na estrutura do RSS para pegar os itens
    // A estrutura geralmente é rss -> channel -> item
    const items = result.rss?.channel?.item || [];

    // 5. Formata para o nosso padrão
    // Pegamos apenas as 10 primeiras notícias
    const news = items.slice(0, 10).map((item: any) => ({
      title: item.title || 'Notícia sem título',
      // O Google News coloca a fonte no final do título ou em source
      source: item.source?.['#text'] || 'Google News', 
      link: item.link
    }));

    return NextResponse.json({ 
      success: true, 
      data: news,
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Erro na API de Notícias:', error);
    
    // Fallback em caso de erro (sem internet ou bloqueio)
    return NextResponse.json({ 
      success: false, 
      data: [
        { title: 'Conectando ao servidor de notícias...' },
        { title: 'Verifique sua conexão com a internet' },
        { title: 'Sistema de TV Corporativa Online' }
      ]
    });
  }
}