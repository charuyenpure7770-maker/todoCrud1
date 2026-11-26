import { Component, OnInit } from '@angular/core';
import { studentArr } from 'src/app/shared/const/student';
import { Istudent } from 'src/app/shared/model/student';
import { SnakBarService } from 'src/app/shared/services/snak-bar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
 studentArr:Istudent[] = studentArr 
 updateCompleted = false;
 editStudent !: Istudent
  constructor(private _snackBar:SnakBarService) { }

  ngOnInit(): void {
  }
onAddStudent(student:Istudent){   
 this.studentArr.unshift(student)
 this._snackBar.snackBar('student is added successfully!!')
}
onEditTodo(student:Istudent){
  this.editStudent = student 
}
onUpdate(updatedObj: Istudent) {
  let getIndex = this.studentArr.findIndex(
    obj => obj.id === updatedObj.id
  );

  this.studentArr[getIndex] = updatedObj;
  this.updateCompleted = !this.updateCompleted;
  this._snackBar.snackBar('Student is updated successfully!!');
}

onRemove(id:string){
 let getIndex = this.studentArr.findIndex(Obj=> Obj.id === id);
 this.studentArr.splice(getIndex,1)
 this._snackBar.snackBar('student is removed successfully!!')
}
}
