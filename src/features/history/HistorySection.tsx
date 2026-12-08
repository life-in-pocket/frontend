import { useEffect, useState } from "react";
import HistoryRow from "./HistoryRow";
import type { History } from "../../types/history";
import { historyFinance } from "../../api/finance";
import { formatDate } from "../../utils/formatDate";

function HistorySection() {
  const [historyData, setHistoryData] = useState<History[]>([]);

  useEffect(() => {
    historyFinance(formatDate(new Date()))
      .then((history) => setHistoryData(history))
      .catch((error) => {
        console.error("Error fetching finance history:", error);
      });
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
