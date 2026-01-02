export interface Task {
    id: number;
    assignedTo: string;
    status: 'Not Started' | 'In Progress' | 'Completed';
    dueDate: Date;
    priority: 'Low' | 'Normal' | 'High';
    comments: string;
}
