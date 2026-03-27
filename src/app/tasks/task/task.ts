import { Component,Input,EventEmitter,Output, inject } from '@angular/core';
import { type Task } from './task.model';
import { Card } from '../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card,DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class TaskComponent {

  private tasksService=inject(TasksService);
  @Input() task :Task = { id: '', userId: '', title: '', dueDate: '', summary: '' };
  @Output() complete = new EventEmitter<string>();
  onCompleteTask() {
    console.log('Task completed:', this.task.title);
    this.tasksService.removeTask(this.task.id);
    //this.complete.emit(this.task.id);
  }
}
