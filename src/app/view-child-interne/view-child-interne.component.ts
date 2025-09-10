import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';

@Component({
  selector: 'app-view-child-interne',
  standalone: true,
  imports: [],
  templateUrl: './view-child-interne.component.html',
  styleUrl: './view-child-interne.component.scss'
})
export class ViewChildInterneComponent implements AfterViewInit {

  @ViewChild('titleElement') titleElement!: ElementRef;

  ngAfterViewInit() {
    console.log(this.titleElement.nativeElement.innerText); // Affiche le texte de l'élément h1
  }

  changeTitle() {
    this.titleElement.nativeElement.innerText = 'Titre modifié !';
  }

  changeTitle2(element: HTMLElement) {
    element.textContent = 'Nouveau titre';
  }
}