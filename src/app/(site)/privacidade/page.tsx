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
          <strong>Métricas de audiência:</strong> usamos o Vercel Web Analytics para saber quais
          páginas são visitadas e de onde vêm as visitas. São registrados o endereço da página, o
          site de origem, a localização aproximada (país, região e cidade), o tipo de dispositivo,
          o sistema e o navegador, com a data e a hora. O visitante é identificado por um código
          temporário, descartado após 24 horas.
        </li>
        <li>
          <strong>Newsletter:</strong> se você se cadastrar, guardamos seu nome, e-mail e a data em
          uma planilha do Google, e usamos o Resend para enviar o e-mail de boas-vindas. Os dados
          servem para enviar materiais e avisos do Vértice Mental, com base no seu consentimento, e
          ficam guardados até você pedir a remoção.
        </li>
        <li>
          <strong>Contato:</strong> se você escrever para nós, recebemos seu e-mail e o que você
          incluir na mensagem, usados apenas para responder.
        </li>
      </ul>
      <p>
        A leitura do site não exige cadastro. A newsletter é opcional, e você pode sair dela a
        qualquer momento respondendo a um dos nossos e-mails.
      </p>
      <h2>Cookies</h2>
      <p>
        Não usamos cookies de publicidade, e as métricas de audiência não usam cookies de
        terceiros. Há cookies necessários ao login da área administrativa. Se passarmos a usar
        anúncios ou afiliados, esta página será atualizada antes.
      </p>
      <h2>Bases legais e compartilhamento</h2>
      <p>
        Os dados de acesso e as métricas são tratados com base no legítimo interesse de manter o
        site seguro e entender o que é útil aos leitores, e os de contato, para atender ao seu
        pedido. Não vendemos dados. Os provedores citados podem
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
