import { Routes } from '@angular/router';
import { Calendar } from './pages/calendar/calendar';

export const routes: Routes = [
  { path: '', component: Calendar },
  { path: '**', redirectTo: '' },
];