
export interface TarotCard {
  id: string;
  number: string;
  name: string;
  symbol: string;
  meaning: string;
}

export const TAROT_CARDS: TarotCard[] = [
  {
    id: 'fool',
    number: '0',
    name: 'Шут',
    symbol: '✦',
    meaning: 'Новые начинания, свобода и открытость новому.',
  },
  {
    id: 'magician',
    number: 'I',
    name: 'Маг',
    symbol: '∞',
    meaning: 'Инициатива, творчество и использование своих возможностей.',
  },
  {
    id: 'high-priestess',
    number: 'II',
    name: 'Верховная Жрица',
    symbol: '☾',
    meaning: 'Интуиция, размышления и внутренний мир.',
  },
  {
    id: 'empress',
    number: 'III',
    name: 'Императрица',
    symbol: '❀',
    meaning: 'Забота, творчество и развитие.',
  },
  {
    id: 'emperor',
    number: 'IV',
    name: 'Император',
    symbol: '♔',
    meaning: 'Порядок, ответственность и структура.',
  },
  {
    id: 'hierophant',
    number: 'V',
    name: 'Иерофант',
    symbol: '✧',
    meaning: 'Обучение, традиции и обмен опытом.',
  },
  {
    id: 'lovers',
    number: 'VI',
    name: 'Влюблённые',
    symbol: '♡',
    meaning: 'Гармония, отношения и осознанный выбор.',
  },
  {
    id: 'chariot',
    number: 'VII',
    name: 'Колесница',
    symbol: '➶',
    meaning: 'Движение вперёд и целеустремлённость.',
  },
  {
    id: 'strength',
    number: 'VIII',
    name: 'Сила',
    symbol: '♌',
    meaning: 'Терпение, уверенность и самообладание.',
  },
  {
    id: 'hermit',
    number: 'IX',
    name: 'Отшельник',
    symbol: '✴',
    meaning: 'Самопознание и время для размышлений.',
  },
  {
    id: 'wheel',
    number: 'X',
    name: 'Колесо Фортуны',
    symbol: '☸',
    meaning: 'Перемены и новые обстоятельства.',
  },
  {
    id: 'justice',
    number: 'XI',
    name: 'Справедливость',
    symbol: '⚖',
    meaning: 'Баланс и ответственность за решения.',
  },
  {
    id: 'hanged-man',
    number: 'XII',
    name: 'Повешенный',
    symbol: '◇',
    meaning: 'Пауза и новый взгляд на ситуацию.',
  },
  {
    id: 'death',
    number: 'XIII',
    name: 'Смерть',
    symbol: '❋',
    meaning: 'Символическое завершение этапа и обновление.',
  },
  {
    id: 'temperance',
    number: 'XIV',
    name: 'Умеренность',
    symbol: '≈',
    meaning: 'Гармония, терпение и чувство меры.',
  },
  {
    id: 'devil',
    number: 'XV',
    name: 'Дьявол',
    symbol: '♢',
    meaning: 'Размышление о привычках и ограничениях.',
  },
  {
    id: 'tower',
    number: 'XVI',
    name: 'Башня',
    symbol: 'ϟ',
    meaning: 'Переосмысление старых представлений.',
  },
  {
    id: 'star',
    number: 'XVII',
    name: 'Звезда',
    symbol: '☆',
    meaning: 'Надежда, вдохновение и новые идеи.',
  },
  {
    id: 'moon',
    number: 'XVIII',
    name: 'Луна',
    symbol: '☽',
    meaning: 'Воображение, чувства и неопределённость.',
  },
  {
    id: 'sun',
    number: 'XIX',
    name: 'Солнце',
    symbol: '☀',
    meaning: 'Радость, ясность и открытость.',
  },
  {
    id: 'judgement',
    number: 'XX',
    name: 'Суд',
    symbol: '✺',
    meaning: 'Подведение итогов и переоценка опыта.',
  },
  {
    id: 'world',
    number: 'XXI',
    name: 'Мир',
    symbol: '◎',
    meaning: 'Завершение, целостность и удовлетворение.',
  },
];
