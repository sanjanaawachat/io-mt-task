import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {



  ngOnInit(): void {
  }

  constructor(
    private dialogRef: MatDialogRef<GetConfirmComponent>,
    
  ) { }

  onconfirm() {
    this.dialogRef.close(true);
  }

  oncancel() {
    this.dialogRef.close(false);
  }
}
