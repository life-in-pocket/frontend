import { useEffect, useState } from "react";
import HistoryRow from "./HistoryRow";
import type { History } from "../../types/history";
import { historyFinance } from "../../api/finance";

function HistorySection() {
  const [historyData, setHistoryData] = useState<History[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    historyFinance()
      .then((history) => {
        if (!isCancelled) setHistoryData(history);
      })
      .catch((err) => {
        console.error("Error fetching finance history:", err);
        if (!isCancelled) setError("Failed to load history. Please try again.");
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col gap-4 px-8 py-6">
      <header className="flex items-baseline justify-between gap-4">
        <h2 className="text-[2.5rem] font-bold text-second-accent">History</h2>
        {!isLoading && !error && (
          <span className="text-lg text-primary">
            {historyData.length} {historyData.length === 1 ? "record" : "records"}
          </span>
        )}
      </header>

      {isLoading && (
        <p className="py-6 text-center text-xl italic text-primary">Loading history...</p>
      )}

      {error && <p className="py-6 text-center text-xl text-reject">{error}</p>}

      {!isLoading && !error && historyData.length === 0 && (
        <p className="py-6 text-center text-xl italic text-primary">
          No history data available.
        </p>
      )}

      {!isLoading && !error && historyData.length > 0 && (
        <ul className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-4">
          {historyData.map((historyRow) => (
            <li key={historyRow.id}>
              <HistoryRow historyRow={historyRow} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HistorySection;
