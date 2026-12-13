const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export async function generateCourse(topic) {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `برای دوره‌ای با موضوع «${topic}» معرفی و سرفصل‌ها را به فارسی و بدون Markdown بنویس.
ساختار JSON: {"intro":"","chapters":[{"title":"","lessons":[""]}]}`,
            },
          ],
        },
      ],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || `خطا: ${res.status}`);

  const data = JSON.parse(json.candidates[0].content.parts[0].text);

  return {
    blocks: [
      { type: "paragraph", data: { text: esc(data.intro) } },
      ...data.chapters.flatMap((c) => [
        { type: "header", data: { text: esc(c.title), level: 3 } },
        {
          type: "list",
          data: {
            style: "unordered",
            items: c.lessons.map((l) => ({
              content: esc(l),
              meta: {},
              items: [],
            })),
          },
        },
      ]),
    ],
  };
}
export async function generateGoogleDescribe(title) {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `برای مقاله «${title}» یک توضیح متای گوگل به فارسی بنویس، حداکثر ۳۵۰ کاراکتر. فقط خود متن را بده، بدون گیومه و Markdown.`,
            },
          ],
        },
      ],
    }),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || `خطا: ${res.status}`);
  return json.candidates[0].content.parts[0].text.trim();
}
