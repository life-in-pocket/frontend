import { useCallback, useEffect, useState } from "react";
import DateRangePicker from "../../components/DatePicker/DateRangePicker";
import TypeOfDatePicker from "../../components/TypeOfDatePicker/TypeOfDatePicker";
import type { PickerType } from "../../types/period";
import BlockStatistic from "./BlockStatistic";
import CircleChart from "./CircleChart";
import { getCircleChart, getStatistic } from "../../api/statistic";
import { fillWeek } from "../../utils/fillWeek";
import { formatDate } from "../../utils/formatDate";
import type { CircleBlock, StatisticBlock } from "../../types/statistic";

function StatisticsSection() {
  const [statisticBlocks, setStatisticBlocks] = useState<StatisticBlock[]>([]);
  const [statisticCircleChart, setStatisticCircleChart] = useState<CircleBlock[]>([]);
  const [firstDate, setFirstDate] = useState<string | null>(null);
  const [lastDate, setLastDate] = useState<string | null>(null);
  const [pickerType, setPickerType] = useState<PickerType>("week");

  const handleDateChange = useCallback((newFirstDate: Date, newLastDate: Date) => {
    setFirstDate(formatDate(newFirstDate));
    setLastDate(formatDate(newLastDate));
  }, []);

  useEffect(() => {
    if (firstDate === null || lastDate === null) return;

    let cancelled = false;

    getStatistic(firstDate, lastDate)
      .then((statistic) => {
        if (!cancelled) setStatisticBlocks(statistic);
      })
      .catch((error) => console.error("getStatistic failed", error));

    getCircleChart(firstDate, lastDate)
      .then((statistic) => {
        if (!cancelled) setStatisticCircleChart(statistic);
      })
      .catch((error) => console.error("getCircleChart failed", error));

    return () => {
      cancelled = true;
    };
  }, [firstDate, lastDate]);

  return (
    <div className="flex flex-col gap-6 px-8 pb-8">
      <header className="flex flex-col items-center gap-2 text-xl font-semibold">
        <TypeOfDatePicker value={pickerType} onChange={setPickerType} />
        <DateRangePicker type={pickerType} onSave={handleDateChange} />
      </header>

      {statisticBlocks.length === 0 && (
        <p className="text-center text-xl font-semibold italic">
          No statistics available for the selected date.
        </p>
      )}

      {firstDate && lastDate && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {statisticBlocks.map((block) => (
            <BlockStatistic
              key={block.title}
              title={block.title}
              data={fillWeek(block.records, firstDate, lastDate)}
            />
          ))}
        </div>
      )}

      {statisticCircleChart.length > 0 && (
        <div className="mx-auto my-0">
          <CircleChart isAnimationActive data={statisticCircleChart} />
        </div>
      )}
    </div>
  );
}

export default StatisticsSection;
