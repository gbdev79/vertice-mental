# Newsletter: planilha do Google + Resend

Fluxo: formulário da home → planilha "Vértice Mental - Inscritos da newsletter" → e-mail de boas-vindas.

## 1. Planilha

1. Abra a planilha no Google Drive.
2. Menu **Extensões > Apps Script**. Apague o que houver e cole o conteúdo de `apps-script.gs`. Salve.
3. **Implantar > Nova implantação > App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Autorize quando o Google pedir e copie a URL terminada em `/exec`.

Essa URL permite gravar na planilha. Trate como senha e não a coloque no Git.
Ao alterar o script, publique em **Implantar > Gerenciar implantações > Editar > Nova versão**.

## 2. Resend

1. Crie a conta em https://resend.com.
2. **Domains > Add domain**: `verticemental.com.br`.
3. Cadastre no Registro.br (DNS do domínio) os registros mostrados pelo Resend e aguarde a verificação.
4. **API Keys**: crie uma chave com permissão apenas de envio.

## 3. Vercel

Em **Settings > Environment Variables** do projeto `vertice-mental`, ambiente Production:

| Nome | Valor |
|---|---|
| `SHEETS_WEBHOOK_URL` | URL `/exec` do Apps Script |
| `RESEND_API_KEY` | chave do Resend |
| `NEWSLETTER_REPLY_TO` | um e-mail que você realmente lê (os inscritos verão este endereço) |

Faça um novo deploy depois de salvar.

## Limites

- Plano grátis do Resend: 3.000 e-mails por mês e 100 por dia.
- Pedidos de saída da lista chegam por resposta ao e-mail: apague a linha na planilha.
- O formulário tem um campo-armadilha contra robôs e não reenvia para quem já está na lista,
  mas não limita tentativas por visitante. Se aparecerem cadastros falsos, adicione um CAPTCHA.
