export type Status = 'TODO' | 'DOING' | 'DONE';

export interface Task {
    id?: number;
    title: string;
    description?: string;
    status: Status;
    dueDate?: string;   // YYYY-MM-DD
    priority?: number;  // 1..5
    createdAt?: string;
    updatedAt?: string;
}