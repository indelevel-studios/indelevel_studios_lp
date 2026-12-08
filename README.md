# Indelevel Studios — Landing Page

Site institucional da Indelevel Studios. Construído em HTML puro com React — sem build e sem bundler. As bibliotecas ficam em `vendor/` e são servidas pelo próprio site, sem CDN externo.

## Rodar localmente

```bash
python3 -m http.server 3000
```

Abra [http://localhost:3000](http://localhost:3000). Qualquer servidor HTTP estático funciona — a escolha é indiferente.

## Estrutura

```
├── index.html              # Entry point — carrega as dependências de vendor/ e os .jsx
├── assets/                 # Logos SVG (dark, light, header, large)
├── vendor/                 # React, ReactDOM, Babel Standalone e Three.js (cópias fixas, ver abaixo)
└── src/
    ├── boundary.jsx        # SafeBoundary: um erro numa seção não apaga a página inteira
    ├── data.jsx            # Todo o conteúdo editável (textos, CTAs, depoimentos, FAQ…)
    ├── app.jsx             # Componente raiz + configuração de tweaks
    ├── sections-top.jsx    # Nav, Hero, Trusted, Pain, Solution
    ├── sections-mid.jsx    # Benefits, Stats, Testimonials, Offer
    ├── sections-bottom.jsx # Objections, Guarantee, Urgency, FAQ, FinalCta, Footer, WaFloat
    ├── icons.jsx           # Ícones SVG inline
    ├── tweaks-panel.jsx    # Painel de ajuste ao vivo (oculto por padrão)
    └── styles.css          # Estilos globais
```

## Editar conteúdo

Todo texto, dado e link fica em [src/data.jsx](src/data.jsx). As principais variáveis:

| Variável | O que controla |
|---|---|
| `WA_LINK` | Link do WhatsApp com mensagem pré-preenchida |
| `CTA_VARIANTS` | Variantes A/B do botão principal |
| `PAIN_POINTS` | Perguntas da seção de dores |
| `CELLS` | Áreas de atuação (Produto, Design, Eng, IA) |
| `BENEFITS` | Cards de benefícios |
| `STATS` | Números de prova social |
| `TESTIMONIALS` | Depoimentos de clientes |
| `DELIVERABLES` | Lista de entregáveis |
| `OBJECTIONS` | Objeções e respostas |
| `FAQ` | Perguntas frequentes |
| `FOUNDERS` | Equipe fundadora |

## Painel de tweaks

O painel de ajuste ao vivo permite mudar CTA variant, modo de accent e densidade sem mexer no código. Para ativá-lo, envie a mensagem `__activate_edit_mode` via `window.postMessage` no console do browser:

```js
window.postMessage({ type: '__activate_edit_mode' }, '*')
```

As opções disponíveis estão em `TWEAK_DEFAULTS` no topo de [src/app.jsx](src/app.jsx).

## Dependências (`vendor/`)

Cópias fixas, servidas pelo próprio site. Antes vinham do unpkg; um CDN lento ou bloqueado deixava a página preta (IND-907).

| Arquivo | Pacote | Origem |
|---|---|---|
| `react.production.min.js` | [React](https://react.dev) 18.3.1 | `https://unpkg.com/react@18.3.1/umd/react.production.min.js` |
| `react-dom.production.min.js` | ReactDOM 18.3.1 | `https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js` |
| `babel.min.js` | [Babel Standalone](https://babeljs.io/docs/babel-standalone) 7.29.0 — transpila JSX no browser | `https://unpkg.com/@babel/standalone@7.29.0/babel.min.js` |
| `three.min.js` | [Three.js](https://threejs.org) 0.160.0 — animação de fundo do hero | `https://unpkg.com/three@0.160.0/build/three.min.js` |

Para atualizar uma versão, baixe o arquivo novo da origem para `vendor/` e troque a versão nesta tabela e no comentário do `index.html`.

O fundo animado do hero é decorativo: sem WebGL (aceleração de hardware desligada, GPU bloqueada pelo navegador), o `DottedSurface` desliga sozinho e o resto da página segue normal. Cada seção do `App` fica dentro de um `SafeBoundary`, para que um erro nela não desmonte a página inteira.

## Deploy

Como é HTML estático, funciona em qualquer CDN ou host estático:

- **Vercel / Netlify:** arraste a pasta ou conecte o repositório, sem configuração de build
- **GitHub Pages:** habilite Pages apontando para a raiz do repositório (`/`)
- **Servidor próprio:** sirva a pasta com nginx/caddy normalmente
