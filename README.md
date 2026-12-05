<div align="center">

<img src="icons/icon-192.png" width="96" alt="Ícone do DMZ Hajin Ops">

# DMZ Hajin Ops

**Mapa interativo e central de farm para o DMZ de Call of Duty: Modern Warfare 4.**
Rotas, portas com chave, loot, checklist pré-deploy e o seu ritmo de XP — no celular, offline, sincronizado com o Google Sheets.

[**Abrir o app**](https://flaviolealsilva.github.io/dmz-hajin-ops/) · [Instalar no Android](#instalar-no-celular) · [Sincronizar com Sheets](#sincronizar-com-google-sheets) · [Contribuir](CONTRIBUTING.md) · [English](#english)

![PWA](https://img.shields.io/badge/PWA-offline-3f5233) ![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-3f5233) ![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-e8901f) ![Temporada](https://img.shields.io/badge/MW4-Season%201%20Reloaded-c2392f)

</div>

<p align="center">
<img src="docs/desktop.png" width="68%" alt="App no computador: mapa de Hajin com pinos e ficha do Mirae General Hospital">
<img src="docs/mobile.png" width="26%" alt="App no celular: mapa de Hajin com a rota numerada">
</p>

## Por que existe

O DMZ de MW4 recompensa quem sabe **para onde ir e em que ordem**. Os guias estão espalhados em dezenas de sites e vídeos. Este app junta tudo num mapa que você usa **durante a partida**, com uma mão, no celular.

## Recursos

| | |
|---|---|
| 🗺️ **Mapa com zoom e camadas** | Pinça, roda do mouse, botões; liga e desliga rota, chaves, locais fora da rota e seus pontos |
| 🔢 **Rota sugerida para solo** | 8 paradas em ordem (Critical Extraction → Dynamic Op → Shopping Hacks → Silent Ledger → loop sul → reator) |
| ✏️ **Rota e pontos seus** | Monte sua rota tocando nos pinos; marque o telefone de Dynamic Op que achou, com nota |
| 🔑 **Portas com chave** | Onde fica cada porta, como conseguir a chave e o que tem dentro; anel dourado onde você já tem a chave |
| 🔍 **Busca** | "vault", "PPSh", "bombeiro"… e o mapa dá zoom no local |
| ✅ **Checklist pré-deploy** | Lobby Neutral, Double XP, DMZ Orders, Rescue Beacon, seguro de arma |
| 📈 **Ritmo de farm** | Anote cada partida: XP/h, $/h, taxa de exfil, modo que mais rende e horas até o nível 70 |
| 📶 **Offline** | Service worker: abre sem internet depois do primeiro acesso |
| ☁️ **Sync com Google Sheets** | Mesmos dados no celular e no PC, com abas de análise na sua planilha |
| 🛰️ **Mapa oficial ao vivo** | O Tac-Map e os marcadores oficiais (bombeiros, clínicas, delegacias, munição, torres UAV, Tenentes, compounds, fortalezas) vêm direto de callofduty.com; nada é copiado para o repositório |
| 🖼️ **Seu print do mapa oficial** | Carregue o print e os pinos aparecem por cima (fica só no seu aparelho) |

## Instalar no celular

**Android (Galaxy S25 e outros), Chrome:**
1. Abra [flaviolealsilva.github.io/dmz-hajin-ops](https://flaviolealsilva.github.io/dmz-hajin-ops/).
2. Toque em **⋮ → Instalar app** (ou **Adicionar à tela inicial**).
3. Abra pelo ícone: tela cheia, sem barra do navegador, funciona offline.

**iPhone, Safari:** Compartilhar → **Adicionar à Tela de Início**.

## Sincronizar com Google Sheets

Opcional. Sem isso, os dados ficam só no aparelho (e você ainda tem o backup em texto).

1. Crie uma planilha nova no Google Sheets (ex.: *DMZ Hajin Ops*).
2. **Extensões → Apps Script**. Apague o conteúdo e cole o arquivo [`apps-script/Code.gs`](apps-script/Code.gs). Salve.
3. **Implantar → Nova implantação → Tipo: App da Web.**
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Autorize o acesso à planilha quando o Google pedir.
5. Copie a URL que termina em **`/exec`**.
6. No app, seção **Sincronizar**, cole a URL e toque em **Salvar URL**. Faça o mesmo no outro aparelho.

A planilha ganha três abas: **Estado** (os dados do app), **Partidas** (seu registro com XP/h e totais) e **Chaves**.

> 🔒 A URL do Web App funciona como uma senha: quem tiver ela pode ler e gravar os dados da sua planilha. Não publique.

## Rodar localmente

Não tem build. Qualquer servidor estático serve:

```bash
git clone https://github.com/flaviolealsilva/dmz-hajin-ops.git
cd dmz-hajin-ops
python3 -m http.server 8000
# abra http://localhost:8000
```

## Estrutura

```
index.html              app (HTML, CSS e JS sem dependências)
data.js                 locais, chaves, partidas e checklist — edite aqui
sw.js                   service worker (offline)
manifest.webmanifest    instalação como app
apps-script/Code.gs     backend opcional de sincronização no Google Sheets
.github/ISSUE_TEMPLATE/  modelo de issue para correção de dados
```

## Contribuir

Os dados mudam a cada temporada: posição de pino, chave nova, loot, missão. Veja o [CONTRIBUTING.md](CONTRIBUTING.md) ou abra uma issue com o modelo **Correção de dados**. Toda correção precisa de temporada e fonte.

## Roadmap

- [ ] Mapa do X01 (Season 1)
- [ ] Localização dos bosses e Tenentes
- [ ] Rotas da comunidade compartilháveis por link
- [ ] Interface em inglês

## Aviso

Projeto de fã, gratuito e sem fins lucrativos. **Sem afiliação com Activision, Infinity Ward ou Call of Duty.** Nomes do jogo pertencem aos seus donos. O repositório **não** inclui o mapa oficial nem artes do jogo. O mapa e os marcadores oficiais são exibidos direto dos servidores da Activision (callofduty.com), com crédito na tela; sem internet, o app mostra um esquema próprio. O print que você carregar fica só no seu aparelho. Os dados vêm de guias da comunidade (nov–dez 2026) e podem mudar com atualizações. Sem glitches ou exploits.

---

## English

**DMZ Hajin Ops** is an offline-first, installable web app for *Call of Duty: Modern Warfare 4* DMZ on the Hajin map: zoomable map with layers, a suggested solo farming route, every key door with where to get the key, loot notes, a pre-deploy checklist and a farm-rate tracker (XP/h, cash/h, hours to level 70). Optional sync to your own Google Sheet through a small Apps Script web app. No dependencies, no build step. UI is in Brazilian Portuguese for now; translations welcome.

Fan project, not affiliated with Activision or Infinity Ward. MIT licensed.
