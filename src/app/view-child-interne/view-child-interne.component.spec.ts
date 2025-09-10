import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewChildInterneComponent } from './view-child-interne.component';

describe('ViewChildInterneComponent', () => {
  let component: ViewChildInterneComponent;
  let fixture: ComponentFixture<ViewChildInterneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewChildInterneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewChildInterneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
