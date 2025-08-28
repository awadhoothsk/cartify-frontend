import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { ProductsPage } from './pages/products/products';
import { LoginPage } from './pages/login/login';
import { RegisterPage } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'products', component: ProductsPage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage }
];
