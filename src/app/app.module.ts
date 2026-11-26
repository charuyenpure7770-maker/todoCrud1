import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoFormComponent } from './shared/component/todo/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo/todo-list/todo-list.component';
import { TodoDashboardComponent } from './shared/component/todo/todo-dashboard/todo-dashboard.component';
import { StudentFormComponent } from './shared/component/student/student-form/student-form.component';
import { StudentTableComponent } from './shared/component/student/student-table/student-table.component';
import { StudentDashboardComponent } from './shared/component/student/student-dashboard/student-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {  MatIconModule} from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { FormsModule } from '@angular/forms';
import { MatSnackBarModule} from '@angular/material/snack-bar'
@NgModule({
  declarations: [
    AppComponent,
    TodoFormComponent,
    TodoListComponent,
    TodoDashboardComponent,
    StudentFormComponent,
    StudentTableComponent,
    StudentDashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
