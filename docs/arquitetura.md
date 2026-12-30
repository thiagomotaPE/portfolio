# Arquitetura do portfólio

Direção aprovada para a refatoração. A estrutura abaixo descreve o destino. A implementação atual continua em uso.

O portfólio permanece uma página principal com navegação por seções e uma rota auxiliar `/load`. Novas páginas podem entrar em `pages/` quando precisarem de rota própria. O [glossário](../GLOSSARY.md) orienta os nomes apresentados ao visitante.

## Onde colocar cada mudança

Dentro de `src/app/`, agrupar o código pela parte do site que o utiliza. Manter componentes standalone do Angular 21, sem dependências novas.

```text
app.component.*
app.config.ts
app.config.server.ts
app.routes.ts
core/
  language/
  preferences/
  seo/
  theme/
layout/
  header/
    language-button/
    theme-button/
  footer/
  focus-section.ts
pages/
  load/
  home/
    home.component.*
    home.animations.ts
    portfolio-data.ts
    hero/
      avatar/
      button/
      saudation/
      social-midias/
    about/
      resume/
    skills/
    projects/
      project-gallery.component.*
      project-card/
    experience/
      options-window/
      experience-card/
```

- A raiz mantém o cabeçalho e o outlet. A Home continua renderizando o rodapé. Assim, acessar `/load` não acrescenta um rodapé à rota.
- O cabeçalho e o rodapé usam a mesma função de foco. Manter essa função em `layout/`. Os botões de idioma e tema pertencem ao cabeçalho.
- A Home define a ordem das seções e suas âncoras. Projetos mantém a galeria na própria `section[projectGallery]`. Habilidades pode continuar no template da Home até ter arquivos próprios. Criar pastas apenas quando houver conteúdo.
- Manter HTML, SCSS e `.spec.ts` junto ao componente. Os roteiros manuais e as verificações de infraestrutura continuam em `tests/` na raiz.
- Uma seção pode consumir dados da Home e recursos de `core/`. Evitar dependências entre seções. Extrair algo para `shared/` apenas quando dois consumidores independentes precisarem do mesmo comportamento.
- Preservar `src/database/`, `src/assets/` e `src/styles.scss`. Atualizar imports relativos ao mover arquivos, inclusive referências Sass e entradas de inicialização do navegador e do servidor.

## Como dividir o DataService

| Responsável | Contrato a preservar |
| --- | --- |
| `pages/home/portfolio-data.ts` | Exportar dados estáticos de `data.json` e tipos derivados para habilidades, projetos, trabalhos e cursos. Os cards recebem dados tipados sem importar o serviço de idioma. |
| `core/language/` | Manter o idioma ativo e derivar dele os textos tipados de `pt.json` e `en.json`. Verificar que ambos atendem ao mesmo contrato. |
| `core/preferences/` | Manter as chaves e valores existentes e tolerar armazenamento indisponível. |
| `core/theme/` | Preservar a escolha e a aplicação do tema pelo serviço atual. |
| `core/seo/` | Aplicar idioma do documento, título e descrição a cada seleção de idioma. A rota `/load` continua controlando a inclusão e a remoção de `noindex`. |

Preservar a sequência de inicialização. O servidor começa em português. Depois da primeira renderização, uma preferência válida vence o idioma do navegador. Sem preferência válida, usar português para `pt` e variantes, e inglês nos demais casos. Gravar a preferência quando o visitante escolher um idioma.

Usar um único signal para o idioma e derivar os textos com `computed`. Durante a migração, manter `texts$` enquanto houver consumidores e preservar a entrega inicial síncrona. Conferir a atualização dos metadados junto com o conteúdo. Remover a interface antiga depois de migrar a raiz, a Home, os controles e os testes.

## Plano incremental

Fazer cada etapa em uma alteração revisável. Executar as verificações abaixo antes de avançar. Se aparecer uma diferença nova, isolá-la na etapa que a introduziu.

1. **Registrar a referência atual.** Executar build e testes, registrar falhas preexistentes e capturar a página em desktop e celular. Incluir as alterações locais de Avatar e Load na comparação. Cobrir com testes os comportamentos da tabela abaixo que ainda estiverem sem proteção.
2. **Mover arquivos.** Começar por configuração, rotas e layout. Depois mover Load e uma seção da Home por vez, com seus testes. Preservar seletores, marcação, estilos, nomes públicos e lógica. Conferir se a quantidade de testes descobertos continua igual após cada movimentação.
3. **Separar os dados estáticos.** Migrar Habilidades, Projetos e Experiência para os dados tipados. Conferir a alternância entre trabalhos e cursos. Verificar referências a `entities/` e `hard-skills/` em código, testes e configuração antes de remover qualquer arquivo sem uso.
4. **Separar idioma e SEO.** Primeiro tipar o contrato atual e extrair a atualização do documento. Depois migrar os consumidores para os textos derivados do idioma. Preservar a origem do título de Projetos em `texts.header.projects` e o tratamento de `robots` em Load.
5. **Isolar animações.** Extrair a lógica para `home.animations.ts`, mantendo a chamada em `afterNextRender` e a limpeza ao destruir a Home. Preservar a ordem das letras, a sincronização com o avatar, o intervalo de 90 ms entre grupos de habilidades e o cancelamento ao receber foco. Evitar elementos extras que quebrem seletores de filhos diretos.
6. **Comparar com a referência.** Repetir a matriz completa e revisar o diff de configuração e assets. Manter o processo de publicação atual.

## Verificação

Na raiz do projeto, executar `npm.cmd run build` e `npm.cmd test -- --watch=false --browsers=ChromeHeadless`. Para verificar a renderização no servidor, executar `npm.cmd run serve:ssr:portfolio` após o build e comparar o HTML recebido com a página após a hidratação.

| Cenário | Resultado esperado |
| --- | --- |
| Abrir `/` e navegar pelo cabeçalho e pelo rodapé | Mesma ordem de [seções e ações](sobre-e-habilidades.md), âncoras e foco por teclado. |
| Abrir `/load` e voltar à Home por navegação interna | Cabeçalho preservado. Rodapé apenas na Home. `noindex` restrito a Load. |
| Alternar português e inglês, recarregar e testar sem armazenamento | Textos, título, descrição e `lang` coerentes. Sem erros de hidratação ou de acesso ao armazenamento. |
| Alternar tema e recarregar | Aparência e persistência iguais à referência. |
| Navegar pela galeria e alternar trabalhos e cursos | Mesmos itens, ordem, links e interações. |
| Testar desktop, celular, teclado e movimento reduzido | Comparar capturas, entrada das seções, foco e posição final da rolagem. Repetir após sair e voltar à Home. |

As verificações de publicação seguem a [documentação de segurança](seguranca.md). Nenhuma etapa exige alterar o ambiente publicado.
