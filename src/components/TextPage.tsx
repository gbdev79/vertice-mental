export default function TextPage({
  titulo,
  atualizadoEm,
  children,
}: {
  titulo: string;
  atualizadoEm?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="w-full max-w-[800px] mx-auto px-5 py-[50px]">
      <h1 className="text-[36px] md:text-[46px] font-serif font-bold text-heading text-center leading-tight">
        {titulo}
      </h1>
      {atualizadoEm && (
        <p className="mt-[10px] text-center text-sm text-gray-400 uppercase tracking-widest">
          Atualizado em {atualizadoEm}
        </p>
      )}
      <div className="article-body mt-[40px] text-[18px]">{children}</div>
    </article>
  );
}
