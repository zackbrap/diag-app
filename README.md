# DiagApp

App web para diagnostico, estimativa de horas e precificacao de desenvolvimento de aplicativos sob demanda.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase Auth e banco de dados
- PDF no frontend com jsPDF

## Como rodar

1. Instale as dependencias:

```bash
npm install
```

2. Copie `.env.example` para `.env` e preencha as chaves do Supabase.

3. Rode o app:

```bash
npm run dev
```

Sem as variaveis do Supabase, o login funciona em modo local para demonstracao.

## Banco Supabase

Execute o arquivo `supabase/schema.sql` no SQL editor do Supabase. O modelo inclui:

- clientes;
- projetos;
- diagnosticos;
- configuracoes de precificacao;
- propostas;
- politicas RLS por usuario autenticado.

## Regras comerciais implementadas

- Bug e nova funcionalidade sao tratados separadamente.
- Garantia tecnica padrao de 30 dias.
- Extras apos 30 dias entram por hora tecnica ou pacote de horas.
- Horas por fase, valor da hora, impostos, risco, lucro e custos podem ser editados.
