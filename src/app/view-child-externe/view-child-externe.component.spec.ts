import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewChildExterneComponent } from './view-child-externe.component';

describe('ViewChildExterneComponent', () => {
  let component: ViewChildExterneComponent;
  let fixture: ComponentFixture<ViewChildExterneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewChildExterneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewChildExterneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
