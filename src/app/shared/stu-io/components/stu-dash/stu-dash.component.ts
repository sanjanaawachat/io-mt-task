import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/Istu';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-stu-dash',
  templateUrl: './stu-dash.component.html',
  styleUrls: ['./stu-dash.component.scss']
})
export class StuDashComponent implements OnInit {
  editObj!: Istd;
  studentArr: Array<Istd> = [
    {
      id: 101,
      fname: "Sanjana",
      lname: "Awachat",
      email: "sanjana@gmail.com",
      contact: 121231425,

    },
    {
      id: 102,
      fname: "Rahul",
      lname: "Sharma",
      email: "rahul@gmail.com",
      contact: 121231425,

    },
    {
      id: 103,
      fname: "Priya",
      lname: "Patil",
      email: "priya@gmail.com",
      contact: 121231425,

    },
    {
      id: 104,
      fname: "Aman",
      lname: "Verma",
      email: "aman@gmail.com",
      contact: 121231425,
    }
  ];

  constructor(private _snackbar: MatSnackBar) { }

  ngOnInit(): void {
  }

  getaddstu(newobj: Istd) {
    this.studentArr.unshift(newobj);

    this._snackbar.open('student added successfully!!!!!!!!', 'close');

  }
  onremovestu(id: number) {
    let getIndex = this.studentArr.findIndex(r => r.id === id);
    console.log(getIndex);
    this.studentArr.splice(getIndex, 1);
    this._snackbar.open('student removed successfully!!!!!!!!', 'close');

  }

  getstuEdit(stu: Istd) {
    console.log(stu);
    this.editObj = stu;
  }

  onupdatedstuObj(updatedObj: Istd) {
    let getIndex = this.studentArr.findIndex(u => u.id === updatedObj.id);
    console.log(getIndex);

    this.studentArr[getIndex] = updatedObj;
    this._snackbar.open('student updated successfully!!!!!!!!', 'close');

  }
}
