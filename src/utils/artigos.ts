import { cacheLife } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

// Leitura pública, sem cookies, para poder ficar em cache (SEO e sitemap)
function publicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export type ArtigoSeo = {
  slug: string;
  titulo: string;
  subtitulo: string | null;
  imagem: string | null;
  conteudo: string | null;
  data_criacao: string;
};

const CAMPOS = 'slug, titulo, subtitulo, imagem, conteudo, data_criacao';

export async function getArtigoSeo(slug: string): Promise<ArtigoSeo | null> {
  'use cache';
  cacheLife('minutes');

  const { data, error } = await publicClient()
    .from('artigos')
    .select(CAMPOS)
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function getArtigosSeo(): Promise<ArtigoSeo[]> {
  'use cache';
  cacheLife('hours');

  const { data, error } = await publicClient()
    .from('artigos')
    .select(CAMPOS)
    .order('data_criacao', { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export function textoPuro(html: string | null) {
  return (html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
