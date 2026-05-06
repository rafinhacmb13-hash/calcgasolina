# Painel de Rotas e Combustível

Site estático em HTML, CSS e JavaScript puro para calcular deslocamento por bairro/localidade na região de Balneário Camboriú, Camboriú e Itajaí, com ponto de partida padrão no CEP 88340-608.

## Como testar

1. Extraia o ZIP.
2. Abra o arquivo `index.html` no navegador.
3. Escolha cidade e bairro.
4. Ajuste consumo médio, preço da gasolina, folga e taxa mínima.
5. Use `Exportar CSV` para gerar uma planilha com os cálculos.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos `index.html`, `styles.css` e `app.js` para a raiz do repositório.
3. Vá em Settings > Pages.
4. Em Source, selecione `Deploy from a branch`.
5. Escolha a branch principal e a pasta `/root`.
6. Salve e aguarde o link ser gerado.

## Observação importante

As distâncias cadastradas são uma base operacional inicial aproximada por bairro/localidade. Para precificação real, abra a rota no mapa, confirme o endereço do cliente e ajuste o KM no próprio painel. Os ajustes ficam salvos no navegador via localStorage.
