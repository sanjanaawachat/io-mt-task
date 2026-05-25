import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private _snackbar: MatSnackBar) { }
  
showMsg(msg: string) {

  this._snackbar.open(msg, 'close', {

    duration: 3000,

    verticalPosition: 'top',

    horizontalPosition: 'right'

  });

}}

