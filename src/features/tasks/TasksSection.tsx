import { useEffect, useState } from "react";
import CreateBlock from "./CreateBlock";
import DatePicker from "../../components/DatePicker/DatePicker";
import Block from "./Block";
import BurgerButton from "../../components/BurgerButton/BurgerButton";
import { createTask, deleteTask, getTasks } from "../../api/tasks";
import { formatDate } from "../../utils/formatDate";
import type { Task } from "../../types/task";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

interface TasksSectionProps {
  isEditing: boolean;
}

function TasksSection({ isEditing }: TasksSectionProps) {
  const [blocks, setBlocks] = useState<Task[]>([]);
  const [selectedDate, setSelectedDate] = useState(() => formatDate(new Date()));
  const [tasksVersion, setTasksVersion] = useState(0);

  const refreshTasks = () => setTasksVersion((version) => version + 1);

  useEffect(() => {
    let cancelled = false;

    getTasks(selectedDate)
      .then((tasks) => {
        if (!cancelled) setBlocks(tasks);
      })
      .catch((error) => {
        if (!cancelled) console.error("Failed to load blocks:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate, tasksVersion]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setBlocks((previous) => {
      const oldIndex = previous.findIndex((block) => block.id === active.id);
      const newIndex = previous.findIndex((block) => block.id === over.id);
      return arrayMove(previous, oldIndex, newIndex);
    });
  };

  const handleDateChange = (date: Date) => {
    setSelectedDate(formatDate(date));
  };

  const createNewBlock = (title: string, time: number, target: number) => {
    createTask({ title: title.trim(), time, target, date: selectedDate })
      .then(() => refreshTasks())
      .catch((error) => {
        if (error.status === 409) {
          alert("A block with this title already exists for the selected date.");
        }
        console.error("Failed to create block:", error);
      });
  };

  const deleteBlock = (id: number) => {
    deleteTask(id)
      .then(() => refreshTasks())
      .catch((error) => console.error("Failed to delete block:", error));
  };

  return (
    <div className="flex flex-col gap-6 px-8 pb-8">
      <header className="relative flex items-center justify-center text-[1.2rem] font-semibold">
        <BurgerButton
          className="absolute top-0 left-0"
          date={selectedDate}
          refreshKey={tasksVersion}
          onTaskToggled={refreshTasks}
        />
        <DatePicker onSave={handleDateChange} />
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((block) => block.id)}
          strategy={rectSortingStrategy}
        >
          <section className="grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] gap-6 auto-rows-55 items-start">
            {blocks.map((block) => (
              <Block
                key={block.id}
                block={block}
                deleteBlock={() => deleteBlock(block.id)}
                isEditing={isEditing}
                refreshTasks={refreshTasks}
              />
            ))}
            <CreateBlock onSave={createNewBlock} isEditing={isEditing} />
          </section>
        </SortableContext>
      </DndContext>
    </div>
  );
}

export default TasksSection;
