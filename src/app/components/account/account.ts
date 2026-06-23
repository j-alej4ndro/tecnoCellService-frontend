import { Component } from '@angular/core';
import { AccountService } from '../../services/account';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class AccountComponent {

  constructor(public accountService: AccountService) { }

  deleteAccount(id: string): void {
    const confirmed = confirm('¿Estás seguro de que deseas eliminar esta cuenta?');
    if (!confirmed) return;

    this.accountService.deleteAccount(id).subscribe({
      next: () => {
        this.accountService.accounts.update(accounts =>
          accounts.filter(a => a._id !== id)
        );
      },
      error: (err) => {
        console.error('Error al eliminar cuenta:', err);
      }
    });
  }
}
