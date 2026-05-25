import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor(private _snackbar:MatSnackBar) { }
    showMsg(msg: string) {
    this._snackbar.open(msg, 'close', {
      duration: 3000
    });
  }
}
