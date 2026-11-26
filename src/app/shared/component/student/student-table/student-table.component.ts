import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { Istudent } from 'src/app/shared/model/student';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input()  studentData!:Istudent[]
@Output() emitEditTodo :EventEmitter<Istudent> = new EventEmitter<Istudent>()
@Output() emitRemoveStd : EventEmitter<string> = new EventEmitter<string>()
editId!:string
@Input() updateCompleted: boolean = false;


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['updateCompleted']) {
      this.editId = '';
    }
  }
  constructor() { }

  ngOnInit(): void {
  }
onEdit(student:Istudent){
this.editId =  student.id
this.emitEditTodo.emit(student)
}

onRemove(id:string){
let getCinfirm = confirm('are you sure , you want to remove this student!!');
if(getCinfirm){
this.emitRemoveStd.emit(id);
}
}
onUpdateChekbox(student:Istudent){
student.isActive = !student.isActive
}
}
