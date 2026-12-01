import EditBlockForm from "./EditBlockForm";
import ProgresBar from "../../components/ProgresBar/ProgresBar";
import BlockNote from "./BlockNote";
import { useState } from "react";
import { updateTime, updateTask, updateDescription, UpdateBlockPayload } from "../../api/tasks";

import { Task } from "../../types/block";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import CardShell from "../../components/Card/CardShell";
import CardBody from "../../components/Card/CardBody";
import CardHeader from "../../components/Card/CardHeader";
import CardProgress from "../../components/Card/CardProgress";
import CardTimeControl from "../../components/Card/CardTimeControl";

interface BlockProps {
    block: Task;
    deleteBlock: () => void;
    isEditing: boolean;
    refreshTasks: () => void;
}

function Block({ block, deleteBlock, isEditing, refreshTasks }: BlockProps) {
    const [isEditingBlock, setIsEditingBlock] = useState(false);
    const [time, setTime] = useState(block.time);
    const [target, setTarget] = useState(block.target);
    const [title, setTitle] = useState(block.title);
    const [description, setDescription] = useState(block.description ?? "");
    const [isTimeUpdating, setIsTimeUpdating] = useState(false);
    const [isActive, setIsActive] = useState(block.isActive);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: block.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const handleSaveMethod = (updatedBlock: UpdateBlockPayload) => {
        updateTask(block.id, updatedBlock)
            .then(() => {
                setTitle(updatedBlock.title);
                setTime(updatedBlock.time);
                setTarget(updatedBlock.target);
                setIsActive(updatedBlock.isActive);
                refreshTasks();
                closeEditor();
            })
            .catch((error) =>
            console.error(`Failed to update block ${block.id}:`, error)
        );
    };

    const handleSaveDescription = (newDescription: string) => {
        updateDescription(block.id, newDescription)
            .then(() => setDescription(newDescription))
            .catch((error) => console.error(`Failed to update description for block ${block.id}:`, error));
    };

    const openEditor = () => setIsEditingBlock(true);
    const closeEditor = () => setIsEditingBlock(false);

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...(isEditing ? listeners : {})}>
            
            <CardShell onFormOpen={openEditor} variant="block">
                <CardBody>
                    <CardHeader title={title} className="text-[2rem] font-semibold"/>
                    <CardTimeControl time={time} onSetTime={setTime} timeChange={0.5} blockId={block.id} />
                    <CardProgress current={time} total={target} />
                </CardBody>
                <p className="text-l">target: {time}/{target}</p>
            </CardShell>

            {isEditing && isEditingBlock && (
                <EditBlockForm
                    onClose={closeEditor}
                    onDelete={deleteBlock}
                    onSave={handleSaveMethod}
                    initialTitle={title}
                    initialTime={time}
                    initialTarget={target}
                    initialIsActiveBlock={isActive}
                />
            )}

            {!isEditing && isEditingBlock && (
                <BlockNote
                    onClose={closeEditor}
                    onSave={handleSaveDescription}
                    block={{ ...block, description }}
                />
            )}

        </div>
    );
}

export default Block;