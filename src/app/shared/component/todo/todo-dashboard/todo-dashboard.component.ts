import { Component, OnInit } from '@angular/core';
import { todoArr } from 'src/app/shared/const/todo';
import { Itodo } from 'src/app/shared/model/todo';
import { SnakBarService } from 'src/app/shared/services/snak-bar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
todoArr:Itodo[] = todoArr || []
editTodo !:Itodo
updateCompleted = false;
  constructor(private _snackBar:SnakBarService) { }

  ngOnInit(): void {
  }

  getNewTodo(todo:Itodo){
  this.todoArr.unshift(todo)
this._snackBar.snackBar("todo is added successfully!!")
}
onEdit(todo:Itodo){
this.editTodo = todo
}

updateObj(updatedObj:Itodo){
let getIndex = this.todoArr.findIndex(obj=> obj.id === updatedObj.id);
this.todoArr[getIndex] = updatedObj;
this._snackBar.snackBar("todo is updated successfully!!")
this.updateCompleted = !this.updateCompleted;
}

removeTodo(id:string){
let getIndex = this.todoArr.findIndex(obj=> obj.id === id);
if(getIndex !== -1){
this.todoArr.splice(getIndex,1);
this._snackBar.snackBar("todo is removed successfully!!")

  }
 }
}

