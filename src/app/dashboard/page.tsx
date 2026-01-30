import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { eq, and } from "drizzle-orm";
import { format } from "date-fns";
import { db, workouts } from "@/db";
import { DatePicker } from "./date-picker";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/");

  const { date: dateParam } = await searchParams;
  const selectedDate = dateParam || format(new Date(), "yyyy-MM-dd");

  const dayWorkouts = await db.query.workouts.findMany({
    where: and(eq(workouts.userId, userId), eq(workouts.date, selectedDate)),
    with: {
      workoutExercises: {
        orderBy: (we, { asc }) => [asc(we.order)],
        with: {
          exercise: true,
          sets: {
            orderBy: (s, { asc }) => [asc(s.order)],
          },
        },
      },
    },
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <DatePicker selectedDate={selectedDate} />
      </div>

      {dayWorkouts.length === 0 ? (
        <p className="text-muted-foreground">No workouts logged for this date.</p>
      ) : (
        <div className="space-y-6">
          {dayWorkouts.map((workout) => (
            <Card key={workout.id}>
              <CardHeader>
                <CardTitle>{workout.name || "Workout"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {workout.workoutExercises.map((we) => (
                  <div key={we.id}>
                    <h3 className="font-medium">{we.exercise.name}</h3>
                    {we.sets.length > 0 && (
                      <table className="mt-1 w-full text-sm">
                        <thead>
                          <tr className="text-muted-foreground text-left">
                            <th className="pr-4">Set</th>
                            <th className="pr-4">Weight</th>
                            <th>Reps</th>
                          </tr>
                        </thead>
                        <tbody>
                          {we.sets.map((set) => (
                            <tr key={set.id}>
                              <td className="pr-4">{set.order}</td>
                              <td className="pr-4">{set.weight}</td>
                              <td>{set.reps}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                    {we.notes && (
                      <p className="text-muted-foreground mt-1 text-sm">
                        {we.notes}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
