insert into public.courses (title, description, slug, level, thumbnail_url)
values
  (
    'Базовый курс РЖЯ',
    'Алфавит, приветствия и простые конструкции.',
    'basic-rsl',
    'beginner',
    null
  ),
  (
    'Повседневные ситуации',
    'Практика разговорных жестов для повседневного общения.',
    'everyday-rsl',
    'intermediate',
    null
  )
on conflict (slug) do nothing;
