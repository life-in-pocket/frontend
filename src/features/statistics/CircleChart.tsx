import { Pie, PieChart, Tooltip } from "recharts";

interface CircleChartProps {
  isAnimationActive: boolean;
  data: { name: string; uv: number }[];
}

export default function CircleChart({ isAnimationActive = true, data }: CircleChartProps) {
  return (
    <PieChart width={600} height={600}>
      <Pie
        activeShape={{ fill: "blue" }}
        data={data}
        dataKey="uv"
        isAnimationActive={isAnimationActive}
      />
      <Tooltip defaultIndex={2} />
    </PieChart>
  );
}
