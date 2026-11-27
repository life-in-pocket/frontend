import { useState } from "react";
import { updateTime } from "../../api/tasks";

function CardTimeControl({ time, onSetTime, timeChange, blockId }: { time: number; onSetTime: (time: number) => void; timeChange: number; blockId: number }) {

    const [isTimeUpdating, setIsTimeUpdating] = useState(false);

    const changeTime = (delta: number, blockId: number, event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        if (isTimeUpdating) return;
        const newTime = time + delta;
        if (newTime < 0) return;
    
        setIsTimeUpdating(true);
        updateTime(blockId, newTime)
            .then(() => onSetTime(newTime))
            .catch((error) => console.error(`Failed to update time for block ${blockId}:`, error))
            .finally(() => setIsTimeUpdating(false));
        };

    return (
        <div className="flex items-center justify-center gap-10">
            <button
                type="button"
                onClick={(event) => {
                    changeTime(-timeChange, blockId, event);
                }}
                disabled={isTimeUpdating}
                aria-label="Decrise time"
                className="cursor-pointer"
            >
                <svg aria-hidden="true" focusable="false" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12H23" />
                </svg>
            </button>

            <span className="text-[1.5rem]">{time} hours</span>

            <button
                type="button"
                onClick={(event) => {
                    changeTime(timeChange, blockId, event);
                }}
                    disabled={isTimeUpdating}
                    aria-label="Increase time"
                    className="cursor-pointer"
                >
                    <svg aria-hidden="true" focusable="false" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 1V23M1 12H23" />
                    </svg>
            </button>
        </div>
    )
}

export default CardTimeControl