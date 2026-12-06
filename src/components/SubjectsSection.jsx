
import { LayoutDashboard } from "lucide-react";

export default function SubjectsSection({ subjects, tasks }) {
  return (
    <section className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-slate-800">
      <div className="mb-4 flex items-center gap-2">
        <LayoutDashboard className="shrink-0 text-emerald-700" />
        <h2 className="font-bold">My subjects</h2>
      </div>

      <div className="space-y-3">
        {subjects.map((subject) => {
          const subjectTaskCount = tasks.filter(
            (task) => task.subjectId === subject.id
          ).length;

          return (
            <div
              key={subject.id}
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-700"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: subject.color }}
                />
                <span className="truncate text-sm font-semibold">
                  {subject.name}
                </span>
              </div>

              <span className="shrink-0 text-xs text-slate-500 dark:text-slate-300">
                {subjectTaskCount} tasks
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
