# Threadline — A frequency only we know

Aventura romântica interativa em seis cenas de tela cheia, com progressão narrativa, painéis de quadrinhos, cidade noturna, teias, humor nerd e declaração final. Cada fase tem uma interação própria, sem arrastar objetos. A música local fornecida pelo usuário aparece no último capítulo.

## Tecnologias
React, Vite e CSS/SVG próprios; não requer backend.

## Executar
Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Build: `npm run build`. Visualização local da build: `npm run preview`.

## Personalizar
Textos de investigação, frases da conexão e capítulos: `src/data/story.js`. Cenas, progressão e interações: `src/App.jsx`. Cidade, painéis, animações e responsividade: `src/styles.css`. Para substituir a música, mantenha o novo arquivo autorizado em `public/audio/meddle-about.mp3`; o navegador inicia a reprodução somente após interação no final.

## Vercel
Importe o projeto/repositório ou execute `npx vercel`. Preset Vite; build `npm run build`; saída `dist`.
