import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Account } from '../../models/account';
import { ActivatedRoute, Router } from '@angular/router';
import { AccountService } from '../../services/account';

@Component({
  selector: 'app-account-form',
  imports: [ReactiveFormsModule],
  templateUrl: './account-form.html',
  styleUrl: './account-form.css',
})
export class AccountForm implements OnInit {
  accountID: any;
  selectAccount?: Account;

  accountForm: FormGroup;
  document: FormControl;
  name: FormControl;
  email: FormControl;
  phone: FormControl;
  address: FormControl;
  role: FormControl;

  constructor(private route: ActivatedRoute, private router: Router, public accountService: AccountService) {
    this.document = new FormControl('', Validators.required)
    this.name = new FormControl('', Validators.required)
    this.email = new FormControl('', Validators.required)
    this.phone = new FormControl('', Validators.required)
    this.address = new FormControl('', Validators.required)
    this.role = new FormControl('')

    this.accountForm = new FormGroup({
      document: this.document,
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      role: this.role
    })
  }

  ngOnInit(): void {
    this.accountID = this.route.snapshot.params['accountID']
    if (this.accountID) {
      this.llamarAccount(this.accountID);
    }
  }

  llamarAccount(accountID: any): void {
    this.accountService.getAccount(accountID).subscribe({
      next: (data) => {
        this.selectAccount = data as Account;
        this.accountForm.patchValue({
          document: this.selectAccount.document,
          name: this.selectAccount.name,
          email: this.selectAccount.email,
          phone: this.selectAccount.phone,
          address: this.selectAccount.address,
          role: this.selectAccount.role
        })
      },
      error: (error) => {
        console.error('Error al obtener account: ', error)
      }
    })
  }

  handleSubmit(): void {
    if (this.accountID) {
      this.accountService.putAccount(this.accountID, this.accountForm.value).subscribe({
        next: () => {
          this.accountService.loadAccounts();
          this.router.navigate(['/accounts']);
        },
        error: (error) => {
          console.error('Error al actualizar cuenta: ', error)
        }
      })
    } else {
      this.accountService.postAccount(this.accountForm.value).subscribe({
        next: () => {
          this.accountService.loadAccounts();
          this.accountForm.reset();
          this.router.navigate(['/accounts']);
        },
        error: (error) => {
          console.error('Error al crear cuenta: ', error)
        }
      })
    }
  }
}
