import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { TodoDashComponent } from './shared/todo-io/components/todo-dash/todo-dash.component';
import { TodoFormComponent } from './shared/todo-io/components/todo-form/todo-form.component';
import { TodoListComponent } from './shared/todo-io/components/todo-list/todo-list.component';
import { StuDashComponent } from './shared/stu-io/components/stu-dash/stu-dash.component';
import { StuFormComponent } from './shared/stu-io/components/stu-form/stu-form.component';
import { StuTableComponent } from './shared/stu-io/components/stu-table/stu-table.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { GetConfirmComponent } from './shared/todo-io/components/get-confirm/get-confirm.component';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    AppComponent,
    TodoDashComponent,
    TodoFormComponent,
    TodoListComponent,
    StuDashComponent,
    StuFormComponent,
    StuTableComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule,
    
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
