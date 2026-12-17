# Revora — Revenue Intelligence

Revora é um frontend demonstrativo de inteligência comercial e recuperação de receita. O produto reúne oportunidades paradas, leads, recomendações e atividade em um workspace local.

> Esta versão é somente frontend. A autenticação não é segurança real, os dados ficam no `localStorage` e nenhum agente ou serviço externo é chamado.

## Executar

Requer Node.js 18 ou superior. Não há dependências npm para instalar.

```bash
npm run build
npm start
```

Abra [http://localhost:4173](http://localhost:4173). Para servir os arquivos sem gerar o build, use `npm run dev`.

## Acesso demonstrativo

- Usuário: `TESTE1`
- Senha: `TESTE1`

O cadastro cria uma conta local neste navegador e não altera a conta demonstrativa.

## Funcionalidades

- Landing page responsiva com narrativa do produto e visualização abstrata animada.
- Login e cadastro simulados, com validação e sessão local.
- Dashboard com indicadores, gráfico, funil, atividade e oportunidades prioritárias.
- Oportunidades com pesquisa, filtros, detalhes, histórico, inclusão, edição, exclusão e status.
- Leads com visualização em lista ou Kanban, prioridade e movimentação por arrastar e soltar.
- Recuperação de receita com justificativa, sugestão de abordagem e aprovação local.
- Inteligência comercial, relatórios, exportação de oportunidades em CSV e métricas demonstrativas.
- Quatro agentes demonstrativos, sem integração com modelos de IA.
- Assistente demonstrativo que resume os registros existentes no navegador.
- Central de notificações, histórico de atividades, integrações simuladas e configurações.
- Tema claro e escuro, preferências locais e restauração dos dados demonstrativos.

## Estrutura

```text
index.html          Entrada da aplicação
styles.css          Identidade visual, temas e responsividade
src/
  app.js            Navegação, telas e interações
  config.js         Marca, navegação e status
  data.js           Dados e séries demonstrativas
  store.js          Persistência e sessão local
server.js           Servidor estático local
scripts/build.js    Geração de dist/
```

O nome e a marca provisória podem ser alterados em `src/config.js`. As cores e temas estão centralizados no início de `styles.css`.

## Limitações e próximos passos

- Senhas e registros ficam no navegador e não devem conter dados reais ou sensíveis.
- Cada navegador mantém seus próprios dados; não existe sincronização entre pessoas ou dispositivos.
- Recomendações, relatórios, agentes, integrações e respostas do assistente são simulados.
- O próximo passo de produção é substituir a sessão local por autenticação segura, persistência no backend, autorização por usuário, integrações de CRM e conexão aprovada com provedores de IA.

## Verificações

```bash
npm run verify
```

O comando valida a sintaxe dos módulos, gera `dist/` e verifica por HTTP se a entrada, os módulos, os estilos responsivos e os dados de demonstração estão disponíveis.

