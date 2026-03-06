import { recommendationByEnergy } from '../utils/streak';

export const energyEmojis = {
  1: '😴',
  2: '😓',
  3: '🙂',
  4: '💪',
  5: '🚀',
} as const;

export const useEnergyRecommendation = (energy: number) => {
  const level = recommendationByEnergy(energy);
  const message =
    level === 'mini'
      ? 'Сегодня низкая энергия. Сделай мини-версию привычки 💛'
      : level === 'normal'
      ? 'Хороший ритм: держи NORMAL-уровень.'
      : 'Ты в ресурсе — попробуй MAX! 🚀';

  return { level, message };
};
