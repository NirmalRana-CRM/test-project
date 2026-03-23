import { Component, Input } from '@angular/core';
import {TaskComponent} from './task/task';

@Component({
  selector: 'app-tasks',
  imports: [TaskComponent],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {

  @Input() userId!: string;
  @Input() title!: string;
  tasks = [
    { id: 't1', userId: 'u1', title: 'Task 1', dueDate: '2024-06-01T10:00:00Z', summary: 'Summary of Task 1' },
    { id: 't2', userId: 'u2', title: 'Task 2', dueDate: '2024-06-02T14:00:00Z', summary: 'Summary of Task 2' },
    { id: 't3', userId: 'u3', title: 'Task 3', dueDate: '2024-06-03T09:00:00Z', summary: 'Summary of Task 3' },
  ];

  get SelectedUserTasks() {
    return this.tasks.filter(task => task.userId === this.userId);
  }
}
