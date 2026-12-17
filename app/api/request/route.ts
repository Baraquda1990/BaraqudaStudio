import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const requestSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(100),
  phone: z.string().trim().min(5, "Укажите телефон").max(30),
  email: z.string().trim().email("Некорректный email").max(254),
  projectType: z.string().trim().min(1, "Выберите тип проекта").max(100),
  description: z.string().trim().max(5000).optional().default(""),
});

// Защита HTML от внедрения разметки
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}

export async function POST(request: NextRequest) {
  try {
    // Проверяем конфигурацию
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
      console.error("Missing Resend environment variables");

      return NextResponse.json(
        { success: false, message: "Ошибка конфигурации сервера" },
        { status: 500 }
      );
    }

    // Получаем данные
    const body: unknown = await request.json();

    // Валидируем данные
    const validation = requestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Проверьте корректность заполнения формы",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, phone, email, projectType, description } =
      validation.data;

    // Формируем письмо
    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeProjectType = escapeHtml(projectType);
    const safeDescription = escapeHtml(description || "Не указано");

    const { data, error } = await resend.emails.send({
      from: "Baraquda Studio <noreply@baraqudastudio.kz>",
      to: [process.env.CONTACT_EMAIL, process.env.CONTACT_EMAIL_RESERF].filter(
        (email): email is string => Boolean(email)
      ),
      subject: `Новая заявка от ${name}`,
      html: `
        <h2>Новая заявка с сайта</h2>

        <p><strong>Имя:</strong> ${safeName}</p>
        <p><strong>Телефон:</strong> ${safePhone}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Тип проекта:</strong> ${safeProjectType}</p>

        <hr />

        <p><strong>Описание проекта:</strong></p>
        <p>${safeDescription.replace(/\n/g, "<br>")}</p>
      `,
      text: `
            Новая заявка с сайта

            Имя: ${name}
            Телефон: ${phone}
            Email: ${email}
            Тип проекта: ${projectType}

            Описание:
            ${description || "Не указано"}
        `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
       { success: false, message: "Не удалось отправить заявку" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Заявка успешно отправлена",
      id: data?.id,
    });
  } catch (error) {
    console.error("Request API error:", error);

    return NextResponse.json(
      { success: false, message: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}