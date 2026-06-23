import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountDetalle } from './account-detalle';

describe('AccountDetalle', () => {
  let component: AccountDetalle;
  let fixture: ComponentFixture<AccountDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
