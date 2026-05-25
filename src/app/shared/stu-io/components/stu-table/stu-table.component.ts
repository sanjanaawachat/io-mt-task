import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/Istu';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-stu-table',
  templateUrl: './stu-table.component.html',
  styleUrls: ['./stu-table.component.scss']
})
export class StuTableComponent implements OnInit {
@Input()getstudata:Array<Istd>=[];
@Output()emitsturemove:EventEmitter<number>=new EventEmitter<number>();
@Output()emitstuEdit:EventEmitter<Istd>=new EventEmitter<Istd>();

  constructor(private _matDialog: MatDialog) { }

  ngOnInit(): void {

  }
  onstuRemove(removeId: number) {

    let matDialogRef = this._matDialog.open(GetConfirmComponent, {
      width: '350px',
      data: removeId
    });

    matDialogRef.afterClosed()
      .subscribe(res => {

        if (res) {
          this.emitsturemove.emit(removeId);
        }

      });

  }

  onstuEdit(stu: Istd) {

    console.log(stu);

    this.emitstuEdit.emit(stu);
    

  }
}