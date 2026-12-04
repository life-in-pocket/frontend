import { useState } from "react";
import CardCreate from "../../components/Card/CardCreate";
import CreateFinanceForm from "./CreateFinanceForm";
import type { FinanceDraft } from "../../types/finance";

interface CreateFinanceProps {
  onCreate: (values: FinanceDraft) => void;
  isEditing: boolean;
}

function CreateFinance({ onCreate, isEditing }: CreateFinanceProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      {isFormOpen && (
        <CreateFinanceForm
          onCreate={onCreate}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      <CardCreate isEditing={isEditing} onOpenForm={() => setIsFormOpen(true)} />
    </>
  );
}

export default CreateFinance;
