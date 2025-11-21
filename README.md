# ExitPlan

O ExitPlan é um sistema simples para ajudar pessoas a organizarem suas assinaturas mensais (como Netflix, Spotify, academias, etc). A ideia principal é evitar aquela surpresa na fatura do cartão e facilitar o cancelamento de serviços que você não usa mais.

## O que o projeto faz

Hoje, o sistema permite:
1. Criar uma conta pessoal.
2. Cadastrar suas assinaturas informando valor, data de cobrança e ciclo (mensal ou anual).
3. Visualizar o gasto total mensal.
4. Receber notificações (por enquanto simuladas) antes da data de renovação.
5. Ter um link direto para a página de cancelamento de cada serviço.

## Como foi construído

O projeto utiliza tecnologias modernas e padrão de mercado:

- **Next.js**: É a base de tudo. Usamos a versão mais recente (App Router) para criar tanto as telas quanto a API.
- **TypeScript**: Para garantir que o código seja mais seguro e com menos erros.
- **Tailwind CSS**: Para estilizar as telas de forma rápida e responsiva.
- **Shadcn/UI**: Uma biblioteca de componentes que nos dá botões, formulários e cards com visual limpo e profissional.
- **Prisma & SQLite**: O Prisma é usado para conversar com o banco de dados. Escolhemos SQLite por ser um arquivo local simples, ideal para começar sem precisar configurar servidores complexos.
- **NextAuth.js**: Para gerenciar o login e a segurança das contas.

## Como rodar no seu computador

Se você quiser testar ou modificar o projeto:

1. Certifique-se de ter o Node.js instalado.
2. Instale as dependências com `npm install`.
3. Crie o banco de dados local com `npx prisma db push`.
4. Inicie o servidor com `npm run dev`.
5. Acesse `http://localhost:3000` no seu navegador.

## Próximos passos

O projeto ainda está em evolução. As próximas melhorias planejadas são:
- Integração real com envio de e-mails.
- Envio de mensagens via WhatsApp.
- Melhoria na visualização de gastos anuais.
