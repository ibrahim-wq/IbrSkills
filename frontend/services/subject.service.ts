import type { SubjectResponse } from "@/types/subject";

export async function getSubjects(): Promise<SubjectResponse> {
  const response = await fetch("http://localhost:3000/api/subjects", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch subjects");
  }

  return response.json();
}
export async function getSubject(id: string) {
  const response = await fetch(
    `http://localhost:3000/api/subjects/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch subject");
  }

  return response.json();
}