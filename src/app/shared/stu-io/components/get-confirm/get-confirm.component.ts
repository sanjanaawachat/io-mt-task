import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss'],



})
export class GetConfirmComponent implements OnInit {
constructor(
    private dialogRef: MatDialogRef<GetConfirmComponent>,
    
  ) { }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  onconfirm() {
    this.dialogRef.close(true);
  }

  oncancel() {
    this.dialogRef.close(false);
  }

}
