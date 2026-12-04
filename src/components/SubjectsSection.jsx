
import { LayoutDashboard } from "lucide-react";

export default function SubjectsSection({ subjects, tasks }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
      <div className="mb-4 flex items-center gap-2">
        <LayoutDashboard className="text-emerald-700" />
        <h2 className="font-bold">My subjects</h2>
      </div>

      <div className="space-y-3">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-700"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: subject.color }}
              />
              <span className="text-sm font-semibold">{subject.name}</span>
            </div>
            <span className="text-xs text-slate-500">
              {tasks.filter((task) => task.subjectId === subject.id).length} tasks
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
