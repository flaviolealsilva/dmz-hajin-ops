# Como contribuir

Os dados mudam a cada temporada. Toda correção ajuda.

## Corrigir ou adicionar dados (o jeito mais fácil)

Todo o conteúdo do mapa fica em [`data.js`](data.js):

- `L`: locais. `x` e `y` são pixels numa imagem de 526 × 700 do mapa oficial de Hajin; `t` é a ameaça (`low`, `mid`, `hi`, `off`); `s` é a ordem na rota sugerida; `keys` lista os ids de chaves que abrem portas ali.
- `K`: chaves. `id: [nome, onde fica a porta e como conseguir]`.
- `STEPS`: as partidas da rota sugerida.
- `PRE`: o checklist pré-deploy.

Dica para posição: no app, use **Mover pinos**, arraste o pino até o lugar certo e copie as coordenadas de `pos` no texto de **Backup**.

## Regras

1. Diga a temporada e a fonte (print, vídeo com minuto ou guia).
2. Não envie imagens com direitos da Activision (mapa oficial, logos, artes). O app desenha o próprio mapa; o print oficial só é carregado pelo usuário no aparelho dele.
3. Sem exploits ou glitches que arrisquem banimento.

Não quer mexer em código? Abra uma issue com o modelo **Correção de dados**.
