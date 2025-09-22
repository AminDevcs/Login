import { Routes } from '@angular/router';
import { Home } from './+pages/home/home';
import { About } from './+pages/about/about';
import { Login } from './+pages/login/login';
import { Register } from './+pages/register/register';
import { NotFound } from './+pages/not-found/not-found';
import { Products } from './+pages/products/products';

export const routes: Routes = [
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'products',component:Products},
    {path:'**',component:NotFound},
    {path:'',redirectTo:'/home',pathMatch:'full'}
];
