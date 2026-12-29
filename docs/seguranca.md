# Plano de segurança do portfólio

Revisão local da branch `hml` em 23/12/2026. As prioridades indicam a ordem sugerida de trabalho. A configuração efetiva do AWS Amplify e os cabeçalhos de produção permanecem sem confirmação.

## Decisões aprovadas

Priorizar a publicação estática com pré-renderização, condicionada à validação em homologação. Adotar uma CSP restritiva e permitir somente os recursos necessários. Manter apenas tema e idioma como preferências locais, evitar rastreamento desnecessário e revisar os dados pessoais do currículo.

Manter a revisão de dependências manual. Esta iniciativa não inclui Dependabot nem novos fluxos de automação no GitHub. Os itens abaixo indicam o que ainda precisa ser executado e validado.

Preservar o visual e as funcionalidades atuais, sem custos adicionais de infraestrutura. Usar os recursos já disponíveis e evitar novas dependências de serviços externos. Se algum controle exigir um plano pago, registrar a limitação e reavaliar a solução antes de contratar qualquer serviço.

## Execução e reversão

Entregar cada etapa separadamente. Antes de começar, registrar a versão atual, a configuração de publicação e capturas das telas em celular e desktop. A cada etapa, executar os testes, comparar o resultado com essa referência e registrar os critérios atendidos. Em caso de regressão, reverter apenas a etapa afetada.

| Etapa | Como reverter |
|---|---|
| Dependências | Restaurar o código, o manifesto, o lockfile e a versão do Node da última etapa validada. |
| Hospedagem | Redirecionar a publicação para o serviço anterior e conferir as duas rotas. |
| Cabeçalhos | Restaurar a configuração anterior do serviço. Se a CSP bloquear recursos necessários, voltar ao modo de relatório durante o ajuste. |
| Privacidade | Reverter a mudança funcional afetada, preservando a remoção de dados pessoais que deixaram de ser públicos. |

## 1. Recuperar o suporte do framework

O `package-lock.json` fixa Angular Core e SSR em 17.1.1 e Express em 4.18.2. O [ciclo de suporte do Angular](https://angular.dev/reference/releases) já terminou para a série 17. O build local passou com Node 24.12.0. Esse resultado não garante compatibilidade oficial.

- [ ] Escolher uma versão suportada e seguir o [guia de atualização](https://angular.dev/update-guide) uma versão principal por vez. Alinhar Node, CLI e TypeScript a cada etapa.
- [ ] Revisar separadamente dependências entregues ao navegador, usadas pelo servidor e usadas apenas no build. Registrar versões, atualizações necessárias e pendências. A presença no lockfile por si só não comprova exposição em produção.
- [ ] Aceitar cada etapa após instalação limpa, build e testes automatizados. Comparar layout móvel e desktop, galeria, currículo, tema e idioma com a versão anterior.

## 2. Validar a publicação estática em homologação

O build de produção gerou `dist/portfolio/browser/index.html` e `load/index.html`, ambos com título e descrição em português. Os dados e traduções vêm de arquivos locais em `src/app/services/data/data.service.ts`. O idioma salvo ou detectado é aplicado no navegador. O README menciona o AWS Amplify, mas não identifica o modo de publicação em uso.

- [ ] Conferir o tipo de serviço atual. Se já for estático, validar a configuração existente. Se executar Node, comparar com uma publicação de teste apenas da pasta `browser`, preservando a opção de voltar ao serviço anterior.
- [ ] Conferir conteúdo da página inicial sem JavaScript, metadados, acesso direto e atualização de ambas as rotas, imagens, fontes e navegação por seções. Validar o inglês após a inicialização do navegador.
- [ ] Manter o acesso direto a `/load` e aplicar `noindex` somente nessa rota. Verificar a resposta inicial de ambas as páginas e confirmar que a página principal continua indexável.
- [ ] Comparar desempenho nas mesmas condições antes de mudar a hospedagem. Manter a pré-renderização durante o build. Remover o servidor em produção somente após confirmar a paridade e a ausência de funcionalidades por requisição.

## 3. Aplicar proteções no ponto de entrega

`server.ts` não configura explicitamente cabeçalhos de segurança. A hospedagem pode fornecê-los. Em publicação estática, alterações no Express não afetam a resposta entregue.

- [ ] Conferir HTTPS, política de referência, proteção contra interpretação incorreta de tipos e restrições de incorporação em frames na configuração do serviço e nas respostas das duas páginas.
- [ ] Seguir o [guia de segurança do Angular](https://angular.dev/best-practices/security) e testar a política de segurança de conteúdo (CSP) em modo de relatório antes de aplicá-la. Incluir na validação o estilo embutido de `src/index.html` e os estilos gerados pelo Angular.
- [ ] Aceitar quando os cabeçalhos esperados estiverem presentes e a política aplicada preservar fontes, imagens, estilos, interações e navegação.

## 4. Privacidade e manutenção

- [ ] Revisar os dados de contato e currículo publicados. Conferir se o armazenamento local se limita às preferências previstas de idioma e tema e se a página funciona com armazenamento indisponível.
- [ ] Inventariar as requisições externas no carregamento e após interações. Registrar finalidade e dados enviados para cada serviço externo.
- [ ] A cada atualização de dependências, repetir instalação limpa, build e testes. Mensalmente, revisar suporte e atualizações pendentes. A cada mudança de hospedagem, repetir as verificações das rotas e dos cabeçalhos.
