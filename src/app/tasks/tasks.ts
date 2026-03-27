import { Component, Input } from '@angular/core';
import {TaskComponent} from './task/task';
import { AddTaskComponent } from './addtask/addtask';
import { TasksService } from './tasks.service';
@Component({
  selector: 'app-tasks',
  imports: [TaskComponent,AddTaskComponent],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {

  @Input() userId!: string;
  @Input() title!: string;
  isAddingTask = false;
  private tasksService: TasksService;

  constructor(tasksService: TasksService) {
    this.tasksService = tasksService;
  }

  get SelectedUserTasks() {
  return this.tasksService.getUserTasks(this.userId);
  }

  onTaskComplete(taskId: string) {
   // this.tasks = this.tasks.filter(task => task.id !== taskId);
    console.log('Task completed and removed:', taskId);
  }

  onAddTask() {
// Logic to add a new task (e.g., show a form, collect input, and update the tasks array)
    console.log('Add Task button clicked');
    this.isAddingTask = true;
    
  }
  onCancelTask() {
// Logic to add a new task (e.g., show a form, collect input, and update the tasks array)
    console.log('Add Task button clicked');
    this.isAddingTask = false;
    
  }
  onAddClickTask(newTask: { id: string; userId: string; title: string; dueDate: string; summary: string }) {
    newTask.userId = this.userId; // Set the userId of the new task to the current user's ID
   // this.tasks.push(newTask);
    this.isAddingTask = false; // Hide the add task form after adding the task
    console.log('New Task added:', newTask);
  }
}
