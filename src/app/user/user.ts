import { Component,computed,Input,input,Output,output,signal,EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { User } from './user.model';
import { Card } from "../shared/card/card";



@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class UserComponent {

 @Input() selected!: Boolean ;
 @Input() user!: User ; 
 @Input({required: true}) id!: string ;
 @Input({required: true}) avatar!: string ;
 @Input({required: true}) name!: string ;
 select=output<string>();
 //@Output() select = new EventEmitter();
 //avatar = input.required<string>();
 // name = input<string>(''); 

 //selectedUser = signal(DUMMY_USERS[0]);

 // imagePath=computed(() => 'assets/users/' + this.avatar());
  
  get imagePath() {
   return 'assets/users/' + this.avatar;
 }

  onSelectUser() {
    //console.log('User selected:', this.selectedUser().name);
    //when clicked, select the next user in the list
    //const currentIndex = DUMMY_USERS.findIndex(user => user.id === this.selectedUser().id);
   // const nextIndex = (currentIndex + 1) % DUMMY_USERS.length;
    //this.selectedUser.set(DUMMY_USERS[nextIndex]);
    this.select.emit(this.id);
  }
}
