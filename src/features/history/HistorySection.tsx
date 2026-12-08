import { useEffect, useState } from "react";
import HistoryRow from "./HistoryRow";
import type { History } from "../../types/history";

function HistorySection() {
  const [historyData, setHistoryData] = useState<History[]>([]);

  useEffect(() => {
    // Fetch history data from your API or local storage
  }, []);
    
  return (
    <div className="flex h-full items-center justify-center text-2xl text-primary">
      {historyData.length > 0 ? (
        historyData.map((historyRow) => (
          <HistoryRow key={historyRow.id} historyRow={historyRow} />
        ))
      ) : (
        <p>No history data available.</p>
      )}
    </div>
  );
}

export default HistorySection;
