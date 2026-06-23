import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AccountDetalle } from './pages/account-detalle/account-detalle';
import { AccountComponent } from './components/account/account';
import { AccountCrear } from './pages/account-crear/account-crear';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'accounts', component: AccountComponent },
  { path: 'accounts/:accountID', component: AccountDetalle },
  { path: 'accountcrear', component: AccountCrear },
  { path: 'accountcrear/:accountID', component: AccountCrear }
];
