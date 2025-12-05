import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoyagesManagementComponent } from './voyages-management.component';

describe('VoyagesManagementComponent', () => {
  let component: VoyagesManagementComponent;
  let fixture: ComponentFixture<VoyagesManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VoyagesManagementComponent]
    });
    fixture = TestBed.createComponent(VoyagesManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
