import type { MetadataRoute } from 'next';
import { getArtigosSeo, textoPuro } from '@/utils/artigos';
import { SITE_URL } from '@/utils/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artigos = await getArtigosSeo();

  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog` },
    // Artigos ainda sem texto ficam fora até serem escritos
    ...artigos
      .filter((artigo) => textoPuro(artigo.conteudo))
      .map((artigo) => ({
        url: `${SITE_URL}/artigo/${artigo.slug}`,
        lastModified: artigo.data_criacao,
      })),
  ];
}
