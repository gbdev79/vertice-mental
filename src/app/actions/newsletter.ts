'use server';

import { SITE_NAME, SITE_URL } from '@/utils/site';

export type EstadoNewsletter = { ok: boolean; mensagem: string } | null;

const REMETENTE = 'Vértice Mental <ola@verticemental.com.br>';
const PDF_URL = `${SITE_URL}/docs/${encodeURIComponent('As 7 Leis Herméticas na Vida Cotidiana.pdf')}`;

const SUCESSO = { ok: true, mensagem: 'Cadastro recebido! Confira seu e-mail.' };
const FALHA = { ok: false, mensagem: 'Não foi possível cadastrar agora. Tente novamente mais tarde.' };

function escaparHtml(texto: string) {
  return texto.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export async function inscrever(_anterior: EstadoNewsletter, formData: FormData): Promise<EstadoNewsletter> {
  // Campo invisível: só robôs preenchem
  if (formData.get('site')) return SUCESSO;

  // O nome vai para o e-mail, então links e marcação são removidos
  const nome = String(formData.get('nome') ?? '')
    .replace(/https?:\/\/\S+|www\.\S+|[<>]/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
  const email = String(formData.get('email') ?? '').trim().toLowerCase();

  if (!nome || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, mensagem: 'Confira o nome e o e-mail informados.' };
  }

  const { SHEETS_WEBHOOK_URL, RESEND_API_KEY, NEWSLETTER_REPLY_TO } = process.env;

  if (!SHEETS_WEBHOOK_URL || !RESEND_API_KEY || !NEWSLETTER_REPLY_TO) {
    console.error('Newsletter: variáveis de ambiente não configuradas');
    return FALHA;
  }

  let novo: boolean;
  try {
    const resposta = await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email }),
      signal: AbortSignal.timeout(15000),
    });
    const dados = await resposta.json();
    if (!resposta.ok || !dados.ok) throw new Error(`planilha respondeu ${resposta.status}`);
    novo = dados.novo;
  } catch (erro) {
    console.error('Newsletter: falha ao gravar na planilha', erro);
    return FALHA;
  }

  // Quem já estava na lista não recebe o e-mail de novo
  if (!novo) return SUCESSO;

  try {
    const resposta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: REMETENTE,
        to: email,
        reply_to: NEWSLETTER_REPLY_TO,
        subject: `Boas-vindas ao ${SITE_NAME}`,
        html: `
          <p>Olá, ${escaparHtml(nome)}!</p>
          <p>Que bom ter você no Vértice Mental, um espaço para conectar ideias.</p>
          <p>Como presente de boas-vindas, aqui está o material
          <a href="${PDF_URL}">As 7 Leis Herméticas na Vida Cotidiana</a> (PDF).</p>
          <p>Os artigos estão em <a href="${SITE_URL}/blog">${SITE_URL}/blog</a>.</p>
          <p>Até breve,<br>Gabriel Gonçalves</p>
          <p style="font-size:12px;color:#666">Você recebeu este e-mail porque este endereço foi
          cadastrado em verticemental.com.br. Para sair da lista, responda pedindo a remoção.</p>
        `,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!resposta.ok) throw new Error(`Resend respondeu ${resposta.status}`);
  } catch (erro) {
    console.error('Newsletter: cadastro gravado, mas o e-mail não saiu', erro);
    return { ok: true, mensagem: 'Cadastro recebido!' };
  }

  return SUCESSO;
}
