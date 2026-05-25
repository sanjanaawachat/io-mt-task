import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatDialog } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()gettodolist!:Itodo[];
@Output()emitremovetodo:EventEmitter<number>=new EventEmitter<number>();

@Output()emitedittodo:EventEmitter<Itodo>=new EventEmitter<Itodo>();

  constructor(private _matDialog: MatDialog) { }

  ngOnInit(): void {

  }
onRemovetodo(id: number) {

  let matDialogRef = this._matDialog.open(GetConfirmComponent, {
    width: '350px',
    data: id
  });

  matDialogRef.afterClosed()
    .subscribe(res => {

      if (res) {
        this.emitremovetodo.emit(id);
      }

    });

}

onEdit(todo:Itodo){
 
  this.emitedittodo.emit(todo);
}
}
