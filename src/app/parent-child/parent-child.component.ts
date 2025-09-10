import { Component } from '@angular/core';
import {ChildComponent} from "./child/child.component";

@Component({
  selector: 'app-parent-child',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent-child.component.html',
  styleUrl: './parent-child.component.scss'
})
export class ParentChildComponent {
  parentMessage = 'Message du composant parent';
  childResponse = '';

  receiveMessage(event: string) {
    this.childResponse = event;
  }
}
