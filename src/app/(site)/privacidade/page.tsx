import type { Metadata } from 'next';
import TextPage from '@/components/TextPage';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Como o Vértice Mental trata os seus dados pessoais.',
  alternates: { canonical: '/privacidade' },
};

export default function PrivacidadePage() {
  return (
    <TextPage titulo="Política de Privacidade" atualizadoEm="29 de dezembro de 2026">
      <p>
        Esta política explica como o Vértice Mental, mantido por Gabriel Gonçalves, trata dados
        pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>
      <h2>Quais dados são tratados</h2>
      <ul>
        <li>
          <strong>Dados de acesso:</strong> os provedores de hospedagem (Vercel) e de banco de dados
          (Supabase) podem registrar endereço IP, navegador, data, hora e páginas acessadas, para
          operar e proteger o site.
        </li>
        <li>
          <strong>Contato:</strong> se você escrever para nós, recebemos seu e-mail e o que você
          incluir na mensagem, usados apenas para responder.
        </li>
      </ul>
      <p>
        O site não exige cadastro de leitores. O formulário de aviso de novos artigos ainda não está
        ativo e não armazena dados.
      </p>
      <h2>Cookies</h2>
      <p>
        Hoje não usamos cookies de publicidade nem ferramentas de análise de audiência. Há apenas
        cookies necessários ao login da área administrativa. Se passarmos a usar anúncios,
        afiliados ou métricas, esta página será atualizada antes.
      </p>
      <h2>Bases legais e compartilhamento</h2>
      <p>
        Os dados de acesso são tratados com base no legítimo interesse de manter o site seguro, e os
        de contato, para atender ao seu pedido. Não vendemos dados. Os provedores citados podem
        processá-los fora do Brasil.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir confirmação, acesso, correção, anonimização, exclusão ou portabilidade dos
        seus dados, além de revogar consentimentos. Escreva para{' '}
        <a href="mailto:contato@verticemental.com.br">contato@verticemental.com.br</a>. Você também pode
        recorrer à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>
    </TextPage>
  );
}
