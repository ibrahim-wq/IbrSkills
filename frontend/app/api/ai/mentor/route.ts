import { NextResponse } from "next/server";

import { auth } from "@/auth";

type MentorLanguage = "en" | "ur";

type MentorContext = {
  subject?: {
    id: string;
    nameEn: string;
    nameUr: string;
  };

  level?: {
    id: string;
    titleEn: string;
    titleUr: string;
  };

  unit?: {
    id: string;
    titleEn: string;
    titleUr: string;
  };

  lesson?: {
    id: string;
    titleEn: string;
    titleUr: string;
  };

  language: MentorLanguage;
};

type RequestBody = {
  message?: unknown;
  context?: unknown;
};

function isValidContext(
  value: unknown
): value is MentorContext {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const context =
    value as Record<string, unknown>;

  return (
    context.language === "en" ||
    context.language === "ur"
  );
}

function getLessonTitle(
  context: MentorContext
): string | null {
  if (!context.lesson) {
    return null;
  }

  return context.language === "ur"
    ? context.lesson.titleUr
    : context.lesson.titleEn;
}

function getContextSummary(
  context: MentorContext
): string {
  const parts: string[] = [];

  if (context.subject) {
    parts.push(
      context.language === "ur"
        ? `مضمون: ${context.subject.nameUr}`
        : `Subject: ${context.subject.nameEn}`
    );
  }

  if (context.level) {
    parts.push(
      context.language === "ur"
        ? `سطح: ${context.level.titleUr}`
        : `Level: ${context.level.titleEn}`
    );
  }

  if (context.unit) {
    parts.push(
      context.language === "ur"
        ? `یونٹ: ${context.unit.titleUr}`
        : `Unit: ${context.unit.titleEn}`
    );
  }

  if (context.lesson) {
    parts.push(
      context.language === "ur"
        ? `سبق: ${context.lesson.titleUr}`
        : `Lesson: ${context.lesson.titleEn}`
    );
  }

  return parts.length > 0
    ? parts.join(" • ")
    : context.language === "ur"
      ? "موجودہ سبق کا مخصوص context دستیاب نہیں ہے۔"
      : "No specific lesson context is available.";
}

function createMockResponse(
  message: string,
  context: MentorContext
): string {
  const lessonTitle =
    getLessonTitle(context);

  const contextSummary =
    getContextSummary(context);

  if (context.language === "ur") {
    return [
      "AI Mentor — Mock Mode",
      "",
      lessonTitle
        ? `آپ اس وقت "${lessonTitle}" پڑھ رہے ہیں۔`
        : "آپ اس وقت IbrSkills میں مطالعہ کر رہے ہیں۔",
      "",
      `آپ کا سوال: ${message}`,
      "",
      `موجودہ context: ${contextSummary}`,
      "",
      "یہ ابھی AI Mentor کا development/mock response ہے۔",
      "اصل AI model ابھی connect نہیں کیا گیا تاکہ development کے دوران API cost نہ آئے۔",
      "",
      "Study Tip:",
      "اپنے سوال کو ایک concept کے طور پر سمجھنے کی کوشش کریں۔ پہلے معلوم کریں کہ سوال میں کیا دیا گیا ہے، کیا معلوم کرنا ہے، اور کون سا بنیادی concept استعمال ہوگا۔",
    ].join("\n");
  }

  return [
    "AI Mentor — Mock Mode",
    "",
    lessonTitle
      ? `You are currently studying "${lessonTitle}".`
      : "You are currently studying on IbrSkills.",
    "",
    `Your question: ${message}`,
    "",
    `Current context: ${contextSummary}`,
    "",
    "This is currently the AI Mentor development/mock response.",
    "The real AI model is intentionally not connected yet so IbrSkills development can continue without API costs.",
    "",
    "Study Tip:",
    "Try to understand the question as a concept. First identify what is given, what you need to find, and which basic concept can help you solve it.",
  ].join("\n");
}

export async function POST(
  request: Request
) {
  try {
    /* =========================================================
       AUTHENTICATION
       ========================================================= */

    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /* =========================================================
       REQUEST BODY
       ========================================================= */

    let body: RequestBody;

    try {
      body =
        (await request.json()) as RequestBody;
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON request.",
        },
        {
          status: 400,
        }
      );
    }

    /* =========================================================
       MESSAGE VALIDATION
       ========================================================= */

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return NextResponse.json(
        {
          success: false,
          error: "Message is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (message.length > 4000) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Message is too long. Maximum 4000 characters.",
        },
        {
          status: 400,
        }
      );
    }

    /* =========================================================
       CONTEXT VALIDATION
       ========================================================= */

    if (!isValidContext(body.context)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Valid AI Mentor context is required.",
        },
        {
          status: 400,
        }
      );
    }

    const context = body.context;

    /* =========================================================
       MOCK AI MENTOR
       =========================================================
       
       IMPORTANT:
       
       Real AI provider is intentionally disabled here.
       
       This allows IbrSkills V1 development and testing
       without any external AI API cost.
       
       Later this mock layer can be replaced with a
       provider service without changing the frontend
       API contract.
       ========================================================= */

    const responseMessage =
      createMockResponse(
        message,
        context
      );

    /* =========================================================
       SUCCESS RESPONSE
       ========================================================= */

    return NextResponse.json({
      success: true,

      data: {
        message: responseMessage,

        meta: {
          mode: "mock",
          provider: "mock",
          language: context.language,
        },
      },
    });
  } catch (error) {
    console.error(
      "AI Mentor API error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "AI Mentor could not process your request.",
      },
      {
        status: 500,
      }
    );
  }
}