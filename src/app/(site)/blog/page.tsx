import type { Metadata } from 'next';
import { Suspense } from 'react';
import ArticleCard from '@/components/ArticleCard';
import { createClient } from '@/utils/supabase/server';

export const metadata: Metadata = {
  title: 'Artigos',
  alternates: { canonical: '/blog' },
  description: 'Todos os artigos do Vértice Mental sobre espiritualidade, esoterismo e prosperidade.',
};

async function ArticlesList() {
  const supabase = await createClient();

  const { data: artigos, error } = await supabase
    .from('artigos')
    .select('id, titulo, subtitulo, slug, imagem')
    .order('data_criacao', { ascending: false });

  if (error) {
    return (
      <p className="text-center italic text-gray-500 w-full">
        Não foi possível carregar os artigos agora. Tente novamente em instantes.
      </p>
    );
  }

  if (!artigos || artigos.length === 0) {
    return (
      <p className="text-center italic text-gray-500 w-full">
        Nenhum artigo publicado ainda.
      </p>
    );
  }

  return (
    <>
      {artigos.map((artigo) => (
        <ArticleCard key={artigo.id} artigo={artigo} />
      ))}
    </>
  );
}

export default function BlogPage() {
  return (
    <section className="w-full max-w-[1200px] mx-auto px-4 py-[50px] flex flex-col items-center font-lora">
      <h1 className="text-[40px] md:text-[50px] font-serif font-bold text-heading mb-[10px]">Artigos</h1>
      <p className="text-foreground text-lg italic text-center">
        Todas as reflexões publicadas no Vértice Mental.
      </p>

      <div className="mt-[50px] flex justify-center items-stretch gap-[40px] flex-wrap w-full">
        <Suspense fallback={<p className="text-center italic text-gray-500 w-full">Carregando os artigos...</p>}>
          <ArticlesList />
        </Suspense>
      </div>
    </section>
  );
}
