import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd } from '../../models/Istu';

@Component({
  selector: 'app-stu-form',
  templateUrl: './stu-form.component.html',
  styleUrls: ['./stu-form.component.scss']
})
export class StuFormComponent implements OnInit, OnChanges {
  ISinEditmode: boolean = false;
  @Input() editformpatch!: Istd;
  editObj!: Istd;
  @Output() emitupdatestu: EventEmitter<Istd> = new EventEmitter<Istd>();
  @Output() emitnewstu: EventEmitter<Istd> = new EventEmitter<Istd>();
  @ViewChild('fname') fname!: ElementRef;
  @ViewChild('lname') lname!: ElementRef;
  @ViewChild('email') email!: ElementRef;
  @ViewChild('contact') contact!: ElementRef;
  constructor() { }
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['editformpatch'].currentValue) {
this.ISinEditmode=true;
this.editformpatch.id;
      this.fname.nativeElement.value = this.editformpatch.fname;
      this.lname.nativeElement.value = this.editformpatch.lname;

      this.email.nativeElement.value = this.editformpatch.email;

      this.contact.nativeElement.value = this.editformpatch.contact;


    }
  }
  onaddstu() {
    let newobj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      id: Date.now()
    }

    this.emitnewstu.emit(newobj);
    this.fname.nativeElement.value = '',
      this.lname.nativeElement.value = '',
      this.email.nativeElement.value = '',
      this.contact.nativeElement.value = ''
  }

  onupdatestu() {
    let updatedObj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      id:this.editformpatch.id
    }
    this.emitupdatestu.emit(updatedObj);
  }
}
