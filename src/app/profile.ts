export const profile = {
  name: "mylittlepray",
  role: "Backend Software Engineer",
  about:
    "Разрабатываю бэкенд на Python с фокусом на асинхронные сервисы и микросервисную архитектуру",
  avatar: "/avatar.png",
  technologies: ["Python", "FastAPI", "PostgreSQL", "NATS", "Docker"],
  social: [
    {
      label: "HeadHunter",
      handle: "@mylittlepray",
      url: "https://novosibirsk.hh.ru/resume/40b6daa1ff0b0254ed0039ed1f344171366870",
    },
    { label: "GitHub", handle: "mylittlepray", url: "https://github.com/mylittlepray" },
    { label: "Telegram", handle: "@mylittlepray", url: "https://t.me/mylittlepray" },
  ],
  emails: ["hopelesspray@gmail.com", "mylittlepray@mail.ru"],
} as const;
