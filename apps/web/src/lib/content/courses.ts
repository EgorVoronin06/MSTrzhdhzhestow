export type RoadmapPhase = {
  title: string;
  lessons: string[];
};

export type CourseItem = {
  id: string;
  title: string;
  description: string;
  level: "Начальный" | "Средний" | "Продвинутый";
  lessonsTotal: number;
  progress: number;
  accent: string;
  roadmap: RoadmapPhase[];
};

export const courses: CourseItem[] = [
  {
    id: "basics",
    title: "Базовый курс РЖЯ",
    description:
      "Алфавит, приветствия и простые конструкции — спокойный вход в язык.",
    level: "Начальный",
    lessonsTotal: 16,
    progress: 35,
    accent: "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)",
    roadmap: [
      {
        title: "Блок 1. Знакомство",
        lessons: [
          "Как устроены уроки и прогресс",
          "Алфавит: первая половина букв",
          "Алфавит: вторая половина букв",
        ],
      },
      {
        title: "Блок 2. Первые диалоги",
        lessons: [
          "Приветствие и прощание",
          "Как дела, откуда ты",
          "Семья и простые роли",
        ],
      },
      {
        title: "Блок 3. Закрепление",
        lessons: ["Мини-квиз по алфавиту", "Сценарий «знакомство»", "Итоговое задание"],
      },
    ],
  },
  {
    id: "daily",
    title: "Повседневные ситуации",
    description: "Магазин, транспорт, распорядок дня — язык для бытовых сцен.",
    level: "Средний",
    lessonsTotal: 22,
    progress: 12,
    accent: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
    roadmap: [
      {
        title: "Этап 1. Город",
        lessons: ["Ориентиры и маршруты", "Транспорт и время", "Вопросы в дороге"],
      },
      {
        title: "Этап 2. Покупки",
        lessons: ["Цены и количество", "Продукты и услуги", "Просьбы и отказ"],
      },
      {
        title: "Этап 3. Практика",
        lessons: ["Ролевые диалоги", "Разбор ошибок", "Мини-тест"],
      },
    ],
  },
  {
    id: "grammar",
    title: "Структура предложения",
    description: "Порядок знаков, отрицание, вопросы — опора для сложных фраз.",
    level: "Продвинутый",
    lessonsTotal: 14,
    progress: 0,
    accent: "linear-gradient(135deg, #818cf8 0%, #4f46e5 100%)",
    roadmap: [
      {
        title: "Модуль A",
        lessons: ["Типы предложений", "Вопросительные конструкции", "Порядок хронологии"],
      },
      {
        title: "Модуль B",
        lessons: ["Отрицание и усиление", "Союзы и связки", "Сложные примеры"],
      },
    ],
  },
];
