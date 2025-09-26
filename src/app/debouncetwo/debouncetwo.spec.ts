import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Debouncetwo } from './debouncetwo';

describe('Debouncetwo', () => {
  let component: Debouncetwo;
  let fixture: ComponentFixture<Debouncetwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Debouncetwo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Debouncetwo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
