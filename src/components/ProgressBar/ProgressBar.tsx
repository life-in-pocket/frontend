interface ProgressBarProps {
  currentTime: number;
  targetTime: number;
}

function ProgressBar({ currentTime, targetTime }: ProgressBarProps) {
  const progress = targetTime > 0 ? (currentTime / targetTime) * 100 : 0;

  return (
    <div className="w-full rounded-3xl border-2 border-dark bg-[#b0b2ce]">
      <div
        className="h-8 rounded-3xl bg-second-accent"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  );
}

export default ProgressBar;
