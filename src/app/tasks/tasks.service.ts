import { Injectable } from "@angular/core";
import { Task } from "./task/task.model";

@Injectable({
  providedIn: 'root'
})

export class TasksService {

private tasks = [
    { id: 't1', userId: 'u1', title: 'Task 1', dueDate: '2024-06-01T10:00:00Z', summary: 'Summary of Task 1' },
    { id: 't2', userId: 'u2', title: 'Task 2', dueDate: '2024-06-02T14:00:00Z', summary: 'Summary of Task 2' },
    { id: 't3', userId: 'u3', title: 'Task 3', dueDate: '2024-06-03T09:00:00Z', summary: 'Summary of Task 3' },
  ];

constructor() {

    const tasksData = localStorage.getItem('tasks');
    if (tasksData) {
      this.tasks = JSON.parse(tasksData);
    }

}

  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId === userId) || [];
  }

addtask(task: Task,UserId: string) {
    task.userId = UserId; // Set the userId of the new task to the current user's ID
    this.tasks.push(task);
    console.log('New Task added:', task);
    this.saveTasksToLocalStorage();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    console.log('Task completed and removed:', taskId);
    this.saveTasksToLocalStorage();
  }

  private saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
