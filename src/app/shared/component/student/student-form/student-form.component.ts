import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { flush } from '@angular/core/testing';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/shared/model/student';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  isInEditMode :boolean = false
  @ViewChild('studentForm') studentForm !: NgForm
  @Output() emitNewStudent :EventEmitter<Istudent> =  new EventEmitter<Istudent>()
  @Input() editStudent !:Istudent
  @Output() emitUpdateStudent :EventEmitter<Istudent> = new EventEmitter<Istudent>()

  constructor(private _uuid : UuidService) { }

  ngOnInit(): void {
  }
onAddStudent(){
if(this.studentForm.invalid){
  this.studentForm.form.markAllAsTouched()
}
else{
  // let student : Istudent = {...this.studentForm.form.value , id : this._uuid.getUuid()}
  let student : Istudent = this.studentForm.form.value
  this.studentForm.form.value.id = this._uuid.getUuid()
  console.log(student)
  this.emitNewStudent.emit(student);
  this.studentForm.reset()
}
}

//edit (onchanges)
ngOnChanges(changes:SimpleChanges):void{
  let editStudent = changes['editStudent'].currentValue;
  setTimeout(()=>{
    if(editStudent){
      this.studentForm.form.patchValue(editStudent);
      this.isInEditMode = true
      
    }
  });
}

onUpdateStd(){
  let update_Std :Istudent ={
  ...this.studentForm.form.value,
  id:this.editStudent.id
  }
  this.emitUpdateStudent.emit(update_Std);
 this.studentForm.reset();
 this.isInEditMode = false
}
}
