import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Account } from '../models/account';

@Injectable({
  providedIn: 'root'
})

export class AccountService {

  readonly URL_API = 'http://localhost:3000/api/accounts'
  accounts = signal<Account[]>([]);

  constructor(private http: HttpClient) {
    this.loadAccounts();
  }

  loadAccounts() {
    this.http.get<Account[]>(this.URL_API).subscribe({
      next: (data) => {
        this.accounts.set(data);
      },
      error: (err) => {
        console.error('Error loading accounts:', err);
      }
    })
  }

  getAccount(id: string) {
    return this.http.get(`${this.URL_API}/${id}`)
  }

  postAccount(account: Account) {
    return this.http.post(this.URL_API, account)
  }

  putAccount(id: string, account: Account) {
    return this.http.put(`${this.URL_API}/${id}`, account)
  }

  deleteAccount(id: string) {
    return this.http.delete(`${this.URL_API}/${id}`)
  }
}
