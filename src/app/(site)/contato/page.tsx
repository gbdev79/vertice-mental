import type { Metadata } from 'next';
import Link from 'next/link';
import TextPage from '@/components/TextPage';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com o Vértice Mental.',
  alternates: { canonical: '/contato' },
};

export default function ContatoPage() {
  return (
    <TextPage titulo="Contato">
      <p>Dúvidas, sugestões de tema, correções ou propostas de parceria são bem-vindas.</p>
      <p>
        Escreva para{' '}
        <a href="mailto:contato@verticemental.com.br">contato@verticemental.com.br</a>.
      </p>
      <p>
        Para saber como os dados da sua mensagem são tratados, veja a{' '}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </TextPage>
  );
}
