import Link from 'next/link';
import Image from 'next/image';

type Artigo = {
  titulo: string;
  subtitulo: string | null;
  slug: string;
  imagem: string | null;
};

export default function ArticleCard({ artigo }: { artigo: Artigo }) {
  return (
    <article className="w-full max-w-[500px] h-[480px] bg-white rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.2)] px-[25px] flex flex-col text-center overflow-hidden transition-transform duration-300">
      <Image
        src={artigo.imagem || '/images/leis-hermeticas.webp'}
        alt={artigo.titulo}
        width={450}
        height={220}
        className="w-full h-[220px] object-cover rounded-[8px] mt-[20px] mx-auto"
      />
      <div className="flex-1 mt-[20px]">
        <h3 className="text-[18px] font-serif font-bold text-heading m-0">
          {artigo.titulo}
        </h3>
        <p className="text-gray-600 mt-[10px] line-clamp-2">
          {artigo.subtitulo}
        </p>
      </div>
      <hr className="my-[10px] mx-auto w-1/2 border-gray-200" />
      <Link href={`/artigo/${artigo.slug}`} className="mb-[25px] text-[20px] font-serif font-bold hover:scale-110 hover:text-primary hover:underline underline-offset-[2px] transition-all cursor-pointer">
        Ler artigo completo
      </Link>
    </article>
  );
}
