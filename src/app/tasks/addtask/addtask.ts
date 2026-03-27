import { Component, EventEmitter, inject, Output,Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './addtask.html',
  styleUrl: './addtask.css',
})
export class AddTaskComponent {

  @Input () userId!: string;
  @Output() cancel = new EventEmitter<void>();
  @Output() add = new EventEmitter<{ id: string; userId: string; title: string; dueDate: string; summary: string }>();
  enteredTitle = '';
  enteredDueDate = '';
  enteredSummary = '';
  private tasksService=inject(TasksService);

  onCancel() {
    this.cancel.emit();
    console.log('Add Task cancelled');
  }
  onSubmit() {
    const newTask = {
      id: 't' + Math.random().toString(36).substr(2, 9), // Generate a random ID
      userId: '', // This should be set to the current user's ID
      title: this.enteredTitle,
      dueDate: this.enteredDueDate,
      summary: this.enteredSummary,
    };

    this.tasksService.addtask(newTask, this.userId); // Call the service method to add the task
    this.cancel.emit(); // Emit cancel to hide the form after adding the task
    return;

    this.add.emit(newTask);
    console.log('New Task added:', newTask);
    // Logic to add the new task to the list (e.g., emit an event or call a service)
  }
}
