import { Component, OnInit, Input, Output, EventEmitter, SimpleChange, SimpleChanges } from '@angular/core';
import { Itodo } from 'src/app/shared/model/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
 @Input() todoData !: Itodo[]
 editId!:string
 @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>
 @Output() emitremoveTodo : EventEmitter<string> = new EventEmitter<string>()
 @Input() updateCompleted :  boolean = false

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['updateCompleted']) {
      this.editId = '';
    }
  }
  constructor() { }

  ngOnInit(): void {
  }

  onEditTodo(todo:Itodo){
  this.editId = todo.id
  this.emitNewTodo.emit(todo)
  }

  onRemove(id:string){
  let getConfirm = confirm('are you sure , you want to remove this todo!!')
  if(getConfirm){
     this.emitremoveTodo.emit(id);
  }
  }
  onUpdateCheckbox(todo:Itodo){
  todo.isCompleted = !todo.isCompleted
  }
}
