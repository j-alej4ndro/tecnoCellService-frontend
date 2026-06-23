import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountCrear } from './account-crear';

describe('AccountCrear', () => {
  let component: AccountCrear;
  let fixture: ComponentFixture<AccountCrear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountCrear],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountCrear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
