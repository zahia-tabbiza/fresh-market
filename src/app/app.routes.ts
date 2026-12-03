import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { AddProduct } from './pages/add-product/add-product';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { ModifyProduct } from './pages/modify-product/modify-product';
import { TableauBord } from './pages/tableau-bord/tableau-bord';
import { CartDisplay } from './pages/cart-display/cart-display';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'cart', component: CartDisplay },
  { path: 'tableauDeBord', component: TableauBord, canActivate: [authGuard, adminGuard] },
  { path: 'product/add', component: AddProduct, canActivate: [authGuard, adminGuard] },
  { path: 'product/modify/:id', component: ModifyProduct, canActivate: [authGuard, adminGuard] },
];
