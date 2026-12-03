import Sidebar from "../features/sidebar/Sidebar";
import TypeOfBankPicker from "../components/TypeOfBankPicker/TypeOfBankPicker";
import { useState, useRef } from "react";
import type { Bank } from "../types/bank";
import type { BankType } from "../components/TypeOfBankPicker/TypeOfBankPicker";
import BankWeekPicker from "../features/bank/BankWeekPicker";

function formatDate(date: Date) : string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');        
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function BalanceSection() {
    return (
        <section>

        </section>
    )
}

function IncomeSection() {
    return (
        <section>
            
        </section>
    )
}

function OutcomeSection() {
    return (
        <section>
            
        </section>
    )
}

function Bank() {

    const [isEditing, setIsEditing] = useState(false);
    const [pickerType, setPickerType] = useState<BankType>("outcome");
    const [bank, setBank] = useState<Bank[]>([]);
    const [firstDate, setFirstDate] = useState<string | null>(null);
    const [lastDate, setLastDate] = useState<string | null>(null);
    const firstDateRef = useRef<string | null>(null);
    const lastDateRef = useRef<string | null>(null);

    const handleDateChange = (FirstDate: Date, LastDate: Date) => {
        let newFirstDate = formatDate(FirstDate);
        let newLastDate = formatDate(LastDate);
        firstDateRef.current = newFirstDate;
        lastDateRef.current = newLastDate;
        setFirstDate(newFirstDate);
        setLastDate(newLastDate);
    }

    const renderSection = () => {
    switch (pickerType) {
        case "balance":
            return <BalanceSection />;
        case "income":
            return <IncomeSection />;
        case "outcome":
            return <OutcomeSection />;
        default:
            return null;
        }
    };

    return (
        <div className="grid grid-cols-[18rem_1fr] min-h-screen">
            <Sidebar />
            <main className="grid grid-cols-1 grid-rows-[auto_1fr] min-h-screen p-8">
                <header className="flex flex-col justify-center items-center mt-4 text-xl font-semibold">
                    <button
                        type="button"
                        onClick={() => setIsEditing((prev) => !prev)}
                        className={`absolute top-2 right-2 p-2 rounded-lg transition-colors cursor-pointer hover:text-blue-600 ${
                            isEditing 
                                ? "text-gray-500" 
                                : "text-gray-100"
                            }`}
                        aria-label="Edit block"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                    </button>

                    <TypeOfBankPicker value={pickerType} onChange={setPickerType} />
                    <BankWeekPicker onSave={handleDateChange} />
                </header>

                {renderSection()}
            </main>

        </div>
    )
}

export default Bank