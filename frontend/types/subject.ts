export interface Subject {
  id: string;

  nameEn: string;
  nameUr: string;

  descriptionEn: string | null;
  descriptionUr: string | null;

  icon: string | null;
  color: string | null;
}

export interface SubjectResponse {
  success: boolean;
  count: number;
  data: Subject[];
}