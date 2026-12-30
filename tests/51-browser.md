# Referência de navegador da #51

Revisão 41f7141. Após o build, servir a aplicação pelo servidor SSR local. Usar Chrome com movimento reduzido e perfis novos. Capturar a página inteira após estabilização da rede e carregamento das fontes, com animações desativadas na captura. Repetir a sequência para cada perfil.

| Perfil | Início | Após troca e recarga | Segunda página de Projetos |
| --- | --- | --- | --- |
| 1440 × 900, pt-BR | pt-br | en-us | Page 2 |
| 390 × 900, en-US | en-us | pt-br | Página 2 |

1. Comparar o HTML pré-renderizado e a resposta do servidor em ambas as rotas. Ambos começam com “Thiago Mota | Engenheiro de software” e cabeçalho. Rodapé apenas em `/` e noindex apenas em `/load`.
2. Capturar `/`. Verificar sete grupos de Habilidades. Trocar idioma e tema, aguardar a transição e recarregar. Título, descrição, idioma, títulos das seções, largura e estado do controle de tema persistiram. Em inglês, o título é “Thiago Mota | Software engineer”.
3. Abrir Projetos pelo cabeçalho, expandindo o menu no celular. A âncora e o foco chegaram a Projetos. Selecionar a segunda página e alternar Experiência para cursos e de volta para trabalhos. Foram exibidos 20 cursos e 5 trabalhos.
4. Abrir e capturar `/load`. Em perfil separado en-US com armazenamento bloqueado, trocar idioma e tema. A interface passou a pt-br e aceitou a troca de tema sem exceções.

Capturas de 41f7141 sem edições locais em 1440 px ([Home](51/home-1440.png) e [/load](51/load-1440.png)) e 390 px ([Home](51/home-390.png) e [/load](51/load-390.png)). A execução adicional com as edições locais de Avatar e Load e as duas imagens WebP produziu os mesmos resultados funcionais. Comparar as imagens de cada versão com sua própria referência. Nenhum erro de página ou de console observado.
