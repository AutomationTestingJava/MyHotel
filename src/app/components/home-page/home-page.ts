import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TravelSearch } from './home-page.model';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home-page',
   imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.css']
})
export class HomePage {
  
searchForm: FormGroup;
   constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group<TravelSearch>({
      destination: '',
      dates: '',
      travelers: '2 adults • 0 children • 1 room'
    });
  }
  onSearch(): void {
    const formData: TravelSearch = this.searchForm.value;
    console.log('Search submitted:', formData);
    // TODO: Trigger hotel search logic or navigate to results page
  }


}
