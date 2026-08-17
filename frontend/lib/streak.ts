import { getPakistanDateKey } from "@/lib/date/pakistan";
import { prisma } from "@/lib/prisma";

function addDays(
  dateKey: string,
  amount: number
): string {
  const [year, month, day] =
    dateKey.split("-").map(Number);

  const date = new Date(
    Date.UTC(
      year,
      month - 1,
      day
    )
  );

  date.setUTCDate(
    date.getUTCDate() + amount
  );

  return date
    .toISOString()
    .slice(0, 10);
}

export async function getUserStreak(
  userId: string
) {
  const progressRecords =
    await prisma.userProgress.findMany({
      where: {
        userId,
        OR: [
          {
            lastOpenedAt: {
              not: null,
            },
          },
          {
            completedAt: {
              not: null,
            },
          },
        ],
      },

      orderBy: [
        {
          lastOpenedAt: "desc",
        },
        {
          completedAt: "desc",
        },
      ],

      select: {
        lastOpenedAt: true,
        completedAt: true,
      },
    });

  if (progressRecords.length === 0) {
    return {
      streak: 0,
      lastLearningDate: null,
    };
  }

  const learningDates =
    progressRecords
      .map((record) => {
        const activityDate =
          record.lastOpenedAt ??
          record.completedAt;

        return activityDate
          ? getPakistanDateKey(
              activityDate
            )
          : null;
      })
      .filter(
        (
          date
        ): date is string =>
          date !== null
      );

  const learningDays = [
    ...new Set(learningDates),
  ].sort((a, b) =>
    b.localeCompare(a)
  );

  if (learningDays.length === 0) {
    return {
      streak: 0,
      lastLearningDate: null,
    };
  }

  const latestActivity =
    progressRecords
      .map(
        (record) =>
          record.lastOpenedAt ??
          record.completedAt
      )
      .filter(
        (
          date
        ): date is Date =>
          date !== null
      )
      .sort(
        (a, b) =>
          b.getTime() -
          a.getTime()
      )[0];

  const lastLearningDate =
    latestActivity ?? null;

  const today =
    getPakistanDateKey();

  const yesterday =
    addDays(today, -1);

  const latestDay =
    learningDays[0];

  /*
   * Streak is active when the latest
   * learning activity happened today
   * or yesterday.
   */

  if (
    latestDay !== today &&
    latestDay !== yesterday
  ) {
    return {
      streak: 0,
      lastLearningDate,
    };
  }

  let streak = 1;

  let expectedPreviousDay =
    addDays(
      latestDay,
      -1
    );

  for (
    let i = 1;
    i < learningDays.length;
    i++
  ) {
    if (
      learningDays[i] !==
      expectedPreviousDay
    ) {
      break;
    }

    streak++;

    expectedPreviousDay =
      addDays(
        expectedPreviousDay,
        -1
      );
  }

  return {
    streak,
    lastLearningDate,
  };
}
