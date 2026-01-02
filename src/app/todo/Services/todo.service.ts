import { Injectable } from '@angular/core';
import { Task } from '../Models/todo-model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private tasks: Task[] = [
    {
      id: 1,
      assignedTo: 'User1',
      status: 'Not Started',
      dueDate: new Date(12 - 10 - 2023),
      priority: 'Low',
      comments: 'Nothing'
    },
    {
      id: 2,
      assignedTo: 'User2',
      status: 'Not Started',
      dueDate: new Date(12 - 10 - 2023),
      priority: 'Low',
      comments: 'Nothing'
    },
    {
      id: 3,
      assignedTo: 'User3',
      status: 'Not Started',
      dueDate: new Date(12 - 10 - 2023),
      priority: 'Low',
      comments: 'Nothing'
    },
    {
      id: 4,
      assignedTo: 'User4',
      status: 'Not Started',
      dueDate: new Date(12 - 10 - 2023),
      priority: 'Low',
      comments: 'Nothing'
    },
  ];

  getTasks() {
    return [...this.tasks];
  }

  addTask(task: Task) {
    this.tasks.push({ ...task, id: Date.now() });
  }

  updateTask(task: Task) {
    const i = this.tasks.findIndex(t => t.id === task.id);
    this.tasks[i] = task;
  }

  deleteTasks(ids: number[]) {
    this.tasks = this.tasks.filter(t => !ids.includes(t.id));
  }
}
