# JN IMPORTS — configuração local

## Iniciar o site

1. Instale Node.js 20.6 ou superior.
2. Copie `.env.example` para `.env` e escolha um e-mail e uma senha administrativa fortes. Gere `SESSION_SECRET` aleatoriamente; não reutilize a senha do banco.
3. No terminal, dentro desta pasta, rode `node --env-file=.env server.js`.
4. Abra `http://localhost:3000`.

O painel é acessado em `/admin` e exige a conta definida no `.env`. As rotas administrativas verificam uma sessão no servidor e têm limite de tentativas de login. Não publique `.env`.

## Pagamentos pelo Nubank

O Nu Empresas permite criar cobranças Pix e links de pagamento pelo app ou pela plataforma web. Consulte [Soluções de cobrança do Nu Empresas](https://nubank.com.br/empresas/solucoes-para-cobranca). Este projeto não dispõe de integração automática com a API Nubank para gerar cobranças individuais e confirmar pagamentos. Por isso, o checkout informa essa limitação e bloqueia a criação automática: não marca pedidos como pagos nem libera pedidos com base em comprovantes enviados pelo cliente. Confira os recebimentos na conta Nu Empresas.

## Limitações desta demonstração

Pedidos e sessões ficam em memória e desaparecem quando o servidor reinicia. Antes de uma loja pública, configure armazenamento persistente, HTTPS, confirmação de pagamento fornecida pelo processador e política de privacidade/termos.

## Programa de afiliados

Afiliados recebem comissão demonstrativa sobre pedidos indicados, após confirmação do Pix. O percentual pode ser alterado em `AFFILIATE_COMMISSION_PERCENT` no `.env`; o repasse ao afiliado é manual.