import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {
  @Input() childInput!: string;
  @Output() childOutput = new EventEmitter<string>();

  sendMessage() {
    this.childOutput.emit('Bonjour du composant enfant !');
  }
}
