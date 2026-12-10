import ProgressBar from "../ProgressBar/ProgressBar";

interface CardProgressProps {
  current: number;
  total: number;
}

function CardProgress({ current, total }: CardProgressProps) {
  return <ProgressBar currentTime={current} targetTime={total} />;
}

export default CardProgress;
