import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {ChildComponent} from "./child/child.component";

@Component({
  selector: 'app-view-child-externe',
  standalone: true,
    imports: [
        ChildComponent
    ],
  templateUrl: './view-child-externe.component.html',
  styleUrl: './view-child-externe.component.scss'
})
export class ViewChildExterneComponent implements AfterViewInit {

  @ViewChild(ChildComponent) childComponent!: ChildComponent;

  ngAfterViewInit() {
    //this.childComponent.sayHello(); // Appelle la méthode du composant enfant
  }

  callChildMethod() {
    this.childComponent.sayHello();
  }
}