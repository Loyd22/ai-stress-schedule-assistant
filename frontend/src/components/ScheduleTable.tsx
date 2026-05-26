import type { ScheduleItem } from "../types/schedule";


type ScheduleTableProps = {
  schedule: ScheduleItem[];
};


function ScheduleTable({ schedule }: ScheduleTableProps) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl">
      <div className="border-b border-white/10 px-4 py-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
          Structured Output
        </p>
        <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
          Clean Schedule Table
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs sm:min-w-[680px] sm:text-sm">
          <thead className="bg-white/[0.05] text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3 sm:px-6">Day</th>
              <th className="px-4 py-3 sm:px-6">Start</th>
              <th className="px-4 py-3 sm:px-6">End</th>
              <th className="px-4 py-3 sm:px-6">Subject</th>
              <th className="px-4 py-3 sm:px-6">Room</th>
            </tr>
          </thead>

          <tbody>
            {schedule.map((item, index) => (
              <tr key={index} className="border-t border-white/10 text-slate-300">
                <td className="px-4 py-4 sm:px-6">{item.day || "N/A"}</td>
                <td className="px-4 py-4 sm:px-6">{item.start_time || "N/A"}</td>
                <td className="px-4 py-4 sm:px-6">{item.end_time || "N/A"}</td>
                <td className="px-4 py-4 font-semibold text-white sm:px-6">
                  {item.subject || "N/A"}
                </td>
                <td className="px-4 py-4 sm:px-6">{item.room || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ScheduleTable;
