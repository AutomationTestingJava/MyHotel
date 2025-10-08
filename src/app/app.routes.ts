import { Routes } from '@angular/router';
import { HomePage } from './components/home-page/home-page';
import { Rooms } from './components/rooms/rooms';
import { About } from './components/about/about';


import { Register } from './register/register';
import { Login } from './login/login';
import { Services } from './services/services';
import { ViewDetails } from './view-details/view-details';
import { BookingForm } from './booking-form/booking-form';
import { Payment } from './payment/payment';
// import { HotelSearch } from './hotel-search/hotel-search';

export const routes: Routes = [
  { path: '', component: HomePage },
   { path: 'home', component: HomePage },
  { path: 'rooms', component: Rooms },
  {path:'register',component:Register},
    {path:'login',component:Login},
      {path:'views',component:ViewDetails},
  { path: 'about', component: About },
  { path: 'services', component: Services },

    {path:'payment',component: Payment},
    { path: 'book', component: BookingForm  },
  { path: '**', redirectTo: '' }
];
