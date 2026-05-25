import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  ISinEditmode: boolean = false;
  @Input() editobj!: Itodo;
  @Output() emitnewtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitupdatetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  @ViewChild('todoItem') todoItem!: ElementRef;
  @ViewChild('isCompleted') isCompleted!: ElementRef;


  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editobj'].currentValue
    if (val) {
      this.ISinEditmode = true;
      this.todoItem.nativeElement.value = this.editobj.todoItem;
      this.isCompleted.nativeElement.value = this.editobj.isCompleted;

    }
  }
  onnewtodobtn() {
    let val1: string = this.todoItem.nativeElement.value;
    if (val1.length > 0) {
      let todoObj: Itodo = {
        todoid: Date.now(),
        todoItem: this.todoItem.nativeElement.value,
        isCompleted: this.isCompleted.nativeElement.value === 'true',

      }
      this.emitnewtodo.emit(todoObj);
  
      this.todoItem.nativeElement.value = '',
        this.isCompleted.nativeElement.value = ''

    }

  }

  ontodoupdateObj() {
    let updatedObj: Itodo = {
      todoid: this.editobj.todoid,
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value === 'true',
    }
    this.emitupdatetodo.emit(updatedObj);
  

    this.todoItem.nativeElement.value = '',
      this.isCompleted.nativeElement.value = ''
  }
}
