const API_KEY = "AQ.Ab8RN6LIT3PwOHBmPzy6rX8S8hQv7LkidSGKhPUFa52IYv38rg";

const MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-3.8-flash";

const extractEditorText = (description) => {
  if (!description) return "";

  let content = description;

  if (typeof content === "string") {
    try {
      content = JSON.parse(content);
    } catch {
      return content;
    }
  }

  if (!Array.isArray(content.blocks)) {
    return String(description);
  }

  return content.blocks
    .map((block) => {
      const data = block.data || {};

      const parts = [data.text, data.caption, data.title, data.content];

      if (Array.isArray(data.items)) {
        parts.push(
          ...data.items.map((item) =>
            typeof item === "string" ? item : item.content || item.text || "",
          ),
        );
      }

      if (Array.isArray(data.content)) {
        parts.push(
          ...data.content.flat().filter((item) => typeof item === "string"),
        );
      }

      return parts.filter(Boolean).join("\n");
    })
    .filter(Boolean)
    .join("\n\n");
};

export const analyzeCourse = async ({ title, description }) => {
  if (!API_KEY) {
    throw new Error("کلید API هوش مصنوعی تنظیم نشده است.");
  }

  if (!title?.trim()) {
    throw new Error("عنوان دوره وارد نشده است.");
  }

  const courseDescription = extractEditorText(description);

  if (!courseDescription.trim()) {
    throw new Error("توضیحات دوره وارد نشده است.");
  }

  const prompt = `
تو یک متخصص طراحی، برنامه‌ریزی و ارزیابی دوره‌های آموزشی هستی.

وظیفه تو بررسی کیفیت محتوایی یک دوره آموزشی بر اساس عنوان و توضیحات آن است.

عنوان دوره:
${title}

توضیحات دوره:
${courseDescription}

تحلیل را به زبان فارسی و با ساختار زیر ارائه بده:

### ۱. ارزیابی کلی دوره
موضوع، هدف و کیفیت کلی محتوای دوره را بررسی کن.

### ۲. نقاط قوت
موارد مثبت و ارزشمند دوره را همراه با دلیل بیان کن.

### ۳. نقاط ضعف
کمبودها، ابهامات و ضعف‌های محتوایی دوره را مشخص کن.

### ۴. پیشنهادهای بهبود
پیشنهادهای عملی و مشخص برای بهتر شدن دوره ارائه بده.

### ۵. جمع‌بندی
نتیجه نهایی خودت را درباره کیفیت دوره بیان کن.

قوانین:
- فقط بر اساس عنوان و توضیحات ارائه‌شده تحلیل کن.
- اطلاعاتی را که در توضیحات وجود ندارند، نقص قطعی تلقی نکن.
- نقاط قوت و ضعف باید مستدل و مرتبط با محتوای واقعی دوره باشند.
- از تعریف و تمجید بی‌دلیل خودداری کن.
- پیشنهادهای کاربردی و قابل اجرا ارائه بده.
- پاسخ را خوانا و با تیترهای مشخص بنویس.
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 2000,
          },
        }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "خطا در ارتباط با هوش مصنوعی");
    }

    const analysis = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n");

    if (!analysis) {
      throw new Error("پاسخی از هوش مصنوعی دریافت نشد.");
    }

    return analysis;
  } catch (error) {
    console.error("Course Analysis Error:", error);
    throw error;
  }
};
