import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExempleUnComponent } from './exemple-un.component';

describe('ExempleUnComponent', () => {
  let component: ExempleUnComponent;
  let fixture: ComponentFixture<ExempleUnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExempleUnComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExempleUnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
