import QuizAttemptReview from "@/components/quiz/QuizAttemptReview";

type PageProps = {
  params: Promise<{
    attemptId: string;
  }>;
};

export default async function QuizAttemptReviewPage({
  params,
}: PageProps) {
  const { attemptId } = await params;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <QuizAttemptReview
        attemptId={attemptId}
      />
    </main>
  );
}
