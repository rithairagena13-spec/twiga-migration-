
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Clock3, Pause, Play } from "lucide-react";
import { timerStarted, timerStopped } from "../context/timerSlice";
import { selectAllSubjects } from "../context/subjectsSlice";

export default function TimerDisplay() {
  const dispatch = useDispatch();
  const timer = useSelector((state) => state.timer);
  const subjects = useSelector(selectAllSubjects);

  const [selectedSubject, setSelectedSubject] = useState(
    subjects[0]?.id ?? ""
  );
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!timer.running || !timer.startedAt) {
      setElapsed(0);
      return;
    }

    const update = () => {
      setElapsed(Math.floor((Date.now() - timer.startedAt) / 1000));
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [timer.running, timer.startedAt]);

  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  function start() {
    dispatch(timerStarted(Number(selectedSubject)));
  }

  function stop() {
    dispatch(
      timerStopped({
        startedAt: timer.startedAt,
        subjectId: timer.subjectId,
      })
    );
  }

  return (
    <section className="w-full min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-slate-800">
      <div className="mb-4 flex items-center gap-2">
        <Clock3 className="shrink-0 text-emerald-700" size={20} />
        <h2 className="font-bold">Focus timer</h2>
      </div>

      <p className="mb-5 text-center text-4xl font-bold tracking-wider text-[#173F35] sm:text-5xl dark:text-white">
        {minutes}:{seconds}
      </p>

      <select
        value={timer.running ? timer.subjectId : selectedSubject}
        disabled={timer.running}
        onChange={(event) => setSelectedSubject(event.target.value)}
        className="mb-4 w-full min-w-0 rounded-xl border border-slate-200 bg-transparent p-3 dark:border-slate-600"
      >
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>

      <button
        onClick={timer.running ? stop : start}
        disabled={!timer.running && !selectedSubject}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F35] p-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {timer.running ? <Pause size={18} /> : <Play size={18} />}
        {timer.running ? "Finish session" : "Start focusing"}
      </button>

      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Your timer updates locally without updating the Redux store every second.
      </p>
    </section>
  );
}
