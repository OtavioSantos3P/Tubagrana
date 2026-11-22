# Tubagrana 🦈🪙

Aplicativo mobile gamificado de educação financeira desenvolvido em **React Native + Expo (SDK 58) + TypeScript**.

## Estrutura do Projeto

- `App.tsx`: Navegação principal (Trilha, Desafios Semanais e Perfil) e estado de gamificação (XP, TubaCoins, Nível e Ofensiva).
- `src/components/HeaderBar.tsx`: Barra superior com mascote tubarão, nível, XP, ofensiva e moedas.
- `src/components/QuizModal.tsx`: Modal interativo de quizzes com barra de progresso, feedback explicativo imediato e recompensas.
- `src/data/curriculum.ts`: Módulos, lições de educação financeira (Regra 50-30-20, Reserva de Emergência, Juros Compostos) e desafios semanais.
- `src/types/index.ts`: Tipagens TypeScript do domínio.

## Como rodar

```bash
npm install
npx expo start
```
