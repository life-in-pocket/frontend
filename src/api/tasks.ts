import request from "./client";
import type { Task } from "../types/block";
import type { User } from "../types/user";

interface ApiTask {
    id: number;
    title: string;
    target_default: number;
}

interface ApiDayTask {
    id: number;
    task_id: number;
    date: string;
    is_active: boolean;
    time: number;
    target: number;
    description: string | null;
    task: ApiTask;
}

function mapBlock(raw: ApiDayTask): Task {
    return {
        id: raw.id,
        taskId: raw.task_id,
        date: raw.date,
        isActive: raw.is_active,
        time: raw.time,
        target: raw.target,
        description: raw.description,
        title: raw.task.title,
    };
}

export interface CreateBlockPayload {
    title: string;
    time: number;
    target: number;
    date: string;
}

export interface UpdateBlockPayload {
    title: string;
    time: number;
    target: number;
    isActive: boolean;
}

const PATH = "/days";

export const getTasks = async (date: string): Promise<Task[]> => {
    const data = await request<ApiDayTask[]>(`${PATH}/${date}/tasks`);
    return data.map(mapBlock);
};

export const getAllTasks = async (date: string): Promise<Task[]> => {
    const data = await request<ApiDayTask[]>(`${PATH}/${date}/all-tasks`);
    return data.map(mapBlock);
}

export const createTask = async (payload: CreateBlockPayload): Promise<Task> => {
    const data = await request<ApiDayTask>(`${PATH}/day-tasks`, {
        method: "POST",
        body: JSON.stringify(payload),
    });
    return mapBlock(data);
};

export const updateTask = async (id: number, payload: UpdateBlockPayload): Promise<Task> => {
    const data = await request<ApiDayTask>(`${PATH}/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
    });
    return mapBlock(data);
};

export const updateDescription = async (id: number, description: string | null): Promise<Task> => {
    const data = await request<ApiDayTask>(`${PATH}/${id}/description`, {
        method: "PUT",
        body: JSON.stringify({ description }),
    });
    return mapBlock(data);
};

export const updateTime = async (id: number, time: number): Promise<Task> => {
    const data = await request<ApiDayTask>(`${PATH}/${id}/time`, {
        method: "PATCH",
        body: JSON.stringify({ time }),
    });
    return mapBlock(data);
};

export const updateTaskActive = async (id: number, isActive: boolean): Promise<Task> => {
    const data = await request<ApiDayTask>(`${PATH}/${id}/active`, {
        method: "PATCH",
        body: JSON.stringify({ status: isActive }),
    });
    return mapBlock(data);
}

export const deleteTask = (id: number): Promise<void> =>
    request<void>(`${PATH}/${id}`, { method: "DELETE" });
