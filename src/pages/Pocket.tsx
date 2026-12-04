import { lazy, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AppLayout from "../features/layout/AppLayout";
import BlockTypePicker from "../components/BlockTypePicker/BlockTypePicker";
import EditButton from "../components/EditButton/EditButton";
import { isBlockType, type BlockType } from "../types/blockType";

const TasksSection = lazy(() => import("../features/tasks/TasksSection"));
const BooksSection = lazy(() => import("../features/books/BooksSection"));
const FinanceSection = lazy(() => import("../features/finance/FinanceSection"));
const StatisticsSection = lazy(() => import("../features/statistics/StatisticsSection"));
const HistorySection = lazy(() => import("../features/history/HistorySection"));

const DEFAULT_BLOCK_TYPE: BlockType = "tasks";

function Pocket() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedType = searchParams.get("type");
  const blockType: BlockType = isBlockType(requestedType)
    ? requestedType
    : DEFAULT_BLOCK_TYPE;
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setIsEditing(false);
  }, [blockType]);

  const handleTypeChange = (nextType: BlockType) => {
    setSearchParams({ type: nextType }, { replace: true });
  };

  const canEdit = blockType !== "statistics" && blockType !== "history";

  return (
    <AppLayout>
      <header className="relative flex items-center justify-center px-8 py-4">
        <BlockTypePicker value={blockType} onChange={handleTypeChange} />
        {canEdit && (
          <EditButton
            className="absolute top-1/2 right-8 -translate-y-1/2"
            isEditing={isEditing}
            onToggle={() => setIsEditing((previous) => !previous)}
          />
        )}
      </header>

      <section aria-label={`${blockType} section`} className="flex-1">
        <Suspense
          fallback={
            <p className="px-8 py-6 text-center text-xl italic text-primary">
              Loading section...
            </p>
          }
        >
          {blockType === "tasks" && <TasksSection isEditing={isEditing} />}
          {blockType === "books" && <BooksSection isEditing={isEditing} />}
          {blockType === "finance" && <FinanceSection isEditing={isEditing} />}
          {blockType === "history" && <HistorySection />}
          {blockType === "statistics" && <StatisticsSection />}
        </Suspense>
      </section>
    </AppLayout>
  );
}

export default Pocket;
