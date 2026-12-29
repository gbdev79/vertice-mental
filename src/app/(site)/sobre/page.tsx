import type { Metadata } from 'next';
import Link from 'next/link';
import TextPage from '@/components/TextPage';

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'A ideia por trás do Vértice Mental e quem escreve o projeto.',
  alternates: { canonical: '/sobre' },
};

export default function SobrePage() {
  return (
    <TextPage titulo="Sobre">
      <p>
        O Vértice Mental nasce da ideia de que todo pensamento relevante não surge do nada: ele é
        resultado do encontro entre diferentes ideias.
      </p>
      <p>
        Assim como na geometria, onde um vértice é formado pelo encontro de arestas, aqui cada
        reflexão representa um ponto de convergência entre referências, experiências, conhecimentos
        e questionamentos.
      </p>
      <p>
        É um espaço onde filosofia, ciência, tecnologia, arte, espiritualidade e cultura se
        conectam, não como áreas isoladas, mas como partes de uma mesma rede de pensamento. O
        esoterismo, a espiritualidade e a prosperidade estão entre os principais caminhos dessa
        exploração.
      </p>
      <p>
        O objetivo não é apresentar verdades absolutas, mas provocar conexões. Cada texto é uma
        tentativa de formar novos vértices mentais, pontos onde ideias se cruzam e expandem a forma
        como enxergamos o mundo.
      </p>
      <h2>Quem escreve</h2>
      <p>
        Sou Gabriel Gonçalves, autor do projeto. O que publico aqui nasce dos meus estudos.
      </p>
      <p>
        Se você também acredita que pensar é conectar, está no lugar certo.{' '}
        <Link href="/blog">Conheça os artigos</Link>.
      </p>
    </TextPage>
  );
}
