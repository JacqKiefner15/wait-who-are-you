import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Uploads } from './uploads/uploads';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'uploads', component: Uploads },
  { path: 'contact', component: Contact },
  { path: 'about', component: About },
  { path: '**', redirectTo: '' }
];
