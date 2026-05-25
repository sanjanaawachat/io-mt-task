import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dash',
  templateUrl: './todo-dash.component.html',
  styleUrls: ['./todo-dash.component.scss']
})
export class TodoDashComponent implements OnInit {
  gettodolist!: Itodo;
  editobjtodo!:Itodo;
  todoArr: Itodo[] = [
    {
      todoid: 1,
      todoItem: "Complete Angular Project",
      isCompleted: true
    },
    {
      todoid: 2,
      todoItem: "Learn Node.js Modules",
      isCompleted: false,
    },
    {
      todoid: 3,
      todoItem: "Fix Login Bug",
      isCompleted: true,

    },
    {
      todoid: 4,
      todoItem: "Upload Project to GitHub",
      isCompleted: false

    }
  ];

  constructor(private _snackbar:MatSnackBar) { }

  ngOnInit(): void {


  }

  onaddtodoObj(todoObj: Itodo) {
    this.todoArr.unshift(todoObj);
         this._snackbar.open('todo added successfully!!!!!!!!', 'close');
  }

  ontodoremove(todoid: number) {
    let getIndex = this.todoArr.findIndex(t => t.todoid === todoid);
    console.log(getIndex);

    this.todoArr.splice(getIndex, 1);
         this._snackbar.open('todo remove successfully!!!!!!!!','close');

  }

  onedittodo(todo:Itodo){
this.editobjtodo=todo;
  }

  onupdatedtodo(todo:Itodo){
let getIndex= this.todoArr.findIndex(t=>t.todoid===todo.todoid);
this.todoArr[getIndex]=todo;
     this._snackbar.open('todo updated successfully!!!!!!!!','close');

  }
}
