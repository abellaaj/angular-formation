import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TaskListComponent} from "./task-list/task-list.component";
import {LoginComponent} from "./login/login.component";
import {ExempleUnComponent} from "./exemple-un/exemple-un.component";
import {ParentChildComponent} from "./parent-child/parent-child.component";
import {ViewChildInterneComponent} from "./view-child-interne/view-child-interne.component";
import {ViewChildExterneComponent} from "./view-child-externe/view-child-externe.component";
import {RouterModule, RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskListComponent, LoginComponent, ExempleUnComponent, ParentChildComponent, ViewChildInterneComponent, ViewChildExterneComponent, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-formation';
}
