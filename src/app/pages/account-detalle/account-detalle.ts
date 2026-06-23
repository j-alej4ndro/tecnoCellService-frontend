import { Component, OnInit } from '@angular/core';
import { Account } from '../../models/account';
import { ActivatedRoute } from '@angular/router';
import { AccountService } from '../../services/account';

@Component({
  selector: 'app-account-detalle',
  standalone: true,
  imports: [],
  templateUrl: './account-detalle.html',
  styleUrl: './account-detalle.css',
})
export class AccountDetalle implements OnInit {
  selectAccount?: Account;

  constructor(private route: ActivatedRoute, private accountService: AccountService) { }

  ngOnInit(): void {
    const accountID = this.route.snapshot.params['accountID']
    this.accountService.getAccount(accountID).subscribe({
      next: (data) => {
        this.selectAccount = data as Account;
      },
      error: (err) => {
        console.error('Error al obtener cuenta:', err);
      }
    });
  }
}
