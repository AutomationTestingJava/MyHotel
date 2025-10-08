import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { routes } from './app.routes'; 
import { App } from './app';
import { HomePage } from './components/home-page/home-page';
import { Rooms } from './components/rooms/rooms';
import { About } from './components/about/about';
import { Register } from './register/register';
import { Login } from './login/login';
import { Services } from './services/services';
import { ViewDetails } from './view-details/view-details';
import { BookingForm } from './booking-form/booking-form';
import { HotelSearch } from './hotel-search/hotel-search';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule } from '@angular/common';
@NgModule({
  declarations: [
    
   
  ],
  imports: [
    App,
    BrowserModule,
     CommonModule,
    HttpClientModule,
    FontAwesomeModule,
     ReactiveFormsModule,
      HomePage,
    Rooms,
    About,
    Register,
    Login,
    Services,
    ViewDetails,
    BookingForm,
    HotelSearch,
    RouterModule.forRoot(routes),
  ],
  bootstrap: [App],
})
export class AppModule {}
