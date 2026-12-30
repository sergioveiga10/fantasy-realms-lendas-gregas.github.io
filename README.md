# Fantasy Realms: Lendas Gregas, app de pontuação

Calculadora de pontos em português para o jogo de cartas *Fantasy Realms: Greek Legends*. Toque nas cartas da mão e do Além Vida e veja bônus, penalidades, efeitos de fim de jogo e o total na hora.

Feito por Sergio Veiga.

## Usar

Abra `index.html` no navegador. É um arquivo só, sem instalação nem etapa de build.

## Publicar no GitHub Pages

Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.

## Testes

Precisa do Node.js.

```
node testes.mjs        # regras, exemplos do livro e casos por carta
node combinacoes.mjs   # compara o app com um segundo cálculo, por força bruta
```

## Como a conta é feita

- Insira as cartas como estavam quando a partida acabou, antes de os Monstros atacarem.
- Quando a regra deixa escolher, o app usa a opção que dá mais pontos.
- O exemplo de pontuação do livro de regras imprime 92, mas os valores por carta somam 94. O app mostra 94.

## Fontes

- Layout inspirado em [fantasy-realms.github.io](https://github.com/fantasy-realms/fantasy-realms.github.io) (licença MIT, © 2026 fantasy-realms).
- Dados das cartas conferidos em calculadoras de fãs: [francesa](https://github.com/fantasy-realms-greek/fantasy-realms-greek.github.io), [chinesa](https://github.com/E6ther/fantasy-realms-greek-scorer) e [ucraniana](https://github.com/GoodFry9000/greeklegends-web-score).
- Regras: livro oficial da WizKids (2025).

App de fã, não oficial. Fantasy Realms é marca da WizKids/NECA. Nomes e textos em português são tradução livre.
