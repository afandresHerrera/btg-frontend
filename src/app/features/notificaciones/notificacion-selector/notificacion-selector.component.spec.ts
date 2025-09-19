import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificacionSelectorComponent } from './notificacion-selector.component';

describe('NotificacionSelectorComponent', () => {
  let component: NotificacionSelectorComponent;
  let fixture: ComponentFixture<NotificacionSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificacionSelectorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificacionSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
