import type { History } from "../../types/history";


interface HistoryRowProps {
    historyRow: History
}

function HistoryRow({ historyRow }: HistoryRowProps) {

    return (
        <div className="flex h-full items-center justify-between text-2xl text-primary">

            <div>
                <p>{historyRow.typeOfFinance}</p>
                <p>{historyRow.name}</p>
            </div>

            <div>
                <p>{historyRow.amount}</p>
                <p>{historyRow.date}</p>
            </div>
            
        </div>
    )
}

export default HistoryRow;