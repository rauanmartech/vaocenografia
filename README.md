# Vão Cenografia

Landing page de apresentação para um estúdio conceitual de cenografia de eventos. O acervo tem doze estudos gerados por IA, com filtros, visualização ampliada e seleção de várias referências por foto para o briefing.

## Abrir a apresentação

Abra `site/index.html` em um navegador moderno. As imagens, fontes e interações estão incluídas no projeto. Para servir por HTTP, execute na raiz:

```sh
python -m http.server 4178 --bind 127.0.0.1 --directory site
```

Abra [a prévia local](http://127.0.0.1:4178/).

## Publicar pelo GitHub e pela Vercel

1. Envie o conteúdo da raiz deste repositório para o GitHub, incluindo `vercel.json`, `site/` e `identidade-visual/`.
2. Na Vercel, importe o repositório. Mantenha a raiz do projeto em `.` e o preset em **Other**.
3. Deixe os comandos de instalação e build em branco. A configuração define `site` como diretório de saída.
4. Faça o deploy. Os próximos pushes para a branch de produção atualizam a landing page.

## Personalizar para o profissional

- **Contatos** — Preencha as URLs HTTPS oficiais em `site/contato.js`. A seção final exibe os canais preenchidos. Sem URLs, o visitante pode baixar o briefing e compartilhá-lo por conta própria.
- **Portfólio** — Os títulos, categorias, descrições e textos alternativos ficam em `site/acervo.js`. Cada estudo tem uma imagem ampliada e uma versão menor em `site/assets/fotos/`. Ao incorporar fotos reais, atualize também os destaques em `site/index.html` e a identificação de imagens conceituais nos trechos correspondentes.
- **Identidade** — A paleta e as regras de composição estão em `site/estilo.css`. A marca original e a direção visual estão em `identidade-visual/`. As fontes são locais e incluem suas licenças OFL.
- **Briefing** — O formulário abre o WhatsApp configurado em `site/contato.js`, com o evento, a lista de referências selecionadas e as observações prontas para enviar. O visitante também pode baixar o resumo em TXT.

A pasta de referências do briefing é de uso local e está excluída do Git. A Vercel serve apenas o conteúdo de `site/`.

