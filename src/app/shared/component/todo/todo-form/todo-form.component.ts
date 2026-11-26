import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { title } from 'process';
import { Itodo } from 'src/app/shared/model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEditMode:boolean = false;

@ViewChild("todoForm") todoForm!: NgForm
@Output() emitNewTodo :EventEmitter<Itodo> = new EventEmitter<Itodo>

@Output() emitEmitupdatedObj:EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Input() onEditTodo !: Itodo 
  constructor() { }

  ngOnInit(): void {
  }
//ng chabges 
ngOnChanges(changes:SimpleChanges):void{
  let editTodo = changes['onEditTodo'].currentValue;
  setTimeout(() => {
    if(editTodo){
      this.todoForm.form.patchValue(editTodo);
      this.isInEditMode = true
    }
  });
}


ontodoAdd(){
  if(this.todoForm.invalid){
this.todoForm.form.markAllAsTouched()
  }else{
    let todo: Itodo = this.todoForm.form.value;
    this.emitNewTodo.emit(todo);
    this.todoForm.reset()
  }
}

//update
onUpdateTodo(){
  let updatedObj:Itodo = {
   ...this.todoForm.form.value,
   id:this.onEditTodo.id,
   
  }
  this.emitEmitupdatedObj.emit(updatedObj);
  this.todoForm.reset();
  this.isInEditMode = false
}
}

