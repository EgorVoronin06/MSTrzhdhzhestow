export type LinkItem = {
  label: string;
  href: string;
  description?: string;
};

export const knowledgeBaseLinks: LinkItem[] = [
  {
    label: "Алфавит",
    href: "/knowledge-base/alphabet",
    description: "Азбука жестов с простыми карточками и примерами.",
  },
  {
    label: "Словарь",
    href: "/knowledge-base/dictionary",
    description: "Поиск по жестам, словам и тематическим наборам.",
  },
];

export const footerLinkGroups = [
  {
    title: "Разделы",
    links: [
      { label: "Курсы", href: "/learn" },
      { label: "Тренажер", href: "/trainer" },
      { label: "О проекте", href: "/about" },
    ],
  },
  {
    title: "База знаний",
    links: knowledgeBaseLinks,
  },
  {
    title: "Профиль",
    links: [
      { label: "Войти", href: "/profile" },
      { label: "Переводчик", href: "/translator" },
      { label: "РЖЯ → текст", href: "/translator/sign-to-text" },
    ],
  },
];
