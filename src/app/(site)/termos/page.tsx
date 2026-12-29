import type { Metadata } from 'next';
import TextPage from '@/components/TextPage';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Condições para uso do conteúdo do Vértice Mental.',
  alternates: { canonical: '/termos' },
};

export default function TermosPage() {
  return (
    <TextPage titulo="Termos de Uso" atualizadoEm="29 de dezembro de 2026">
      <p>Ao navegar pelo Vértice Mental, você concorda com as condições abaixo.</p>
      <h2>Natureza do conteúdo</h2>
      <p>
        Os textos têm caráter informativo e de reflexão, baseados em estudos pessoais do autor.
        Temas como espiritualidade, esoterismo e prosperidade envolvem crenças e interpretações, e
        não são apresentados como comprovação científica.
      </p>
      <p>
        Nada aqui substitui orientação médica, psicológica, financeira ou jurídica. Não há promessa
        de cura, ganho financeiro ou qualquer outro resultado. As decisões tomadas a partir do
        conteúdo são de responsabilidade de quem as toma.
      </p>
      <h2>Direitos autorais</h2>
      <p>
        O conteúdo próprio do Vértice Mental não pode ser copiado ou republicado integralmente sem
        autorização. Trechos curtos podem ser citados com crédito e link para a página original.
      </p>
      <h2>Links e recomendações</h2>
      <p>
        Links para outros sites são de responsabilidade de quem os mantém. Caso haja links de
        afiliado ou conteúdo patrocinado, isso será informado junto ao conteúdo.
      </p>
      <h2>Alterações e lei aplicável</h2>
      <p>
        Estes termos podem ser atualizados, e a data no topo indica a última revisão. Aplica-se a
        legislação brasileira. Dúvidas:{' '}
        <a href="mailto:contato@verticemental.com.br">contato@verticemental.com.br</a>.
      </p>
    </TextPage>
  );
}
