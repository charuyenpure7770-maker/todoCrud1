import { Injectable } from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar'
@Injectable({
  providedIn: 'root'
})
export class SnakBarService {

  constructor( private _snackBar:MatSnackBar) { }
  snackBar(msg:string){
    this._snackBar.open(msg,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:2500
    })
  }
}
