export type AIMentorLanguage = "en" | "ur";

export type AIMentorContext = {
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

  language: AIMentorLanguage;
};

export type AIMentorMessageRole =
  | "user"
  | "assistant";

export type AIMentorMessage = {
  id: string;
  role: AIMentorMessageRole;
  content: string;
  createdAt: string;
};