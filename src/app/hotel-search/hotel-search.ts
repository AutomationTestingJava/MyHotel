import { Component } from '@angular/core';
import { HotelService } from '../hotel-search/hotel.service';
import { HotelDTO } from '../hotel-search/hotel.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-hotel-search',
  templateUrl: './hotel-search.html',
imports:[CommonModule,FormsModule],
  styleUrls: ['./hotel-search.css']
})
export class HotelSearch {
  keyword: string = '';
  hotels: HotelDTO[] = [];
  isLoading = false;

  constructor(private hotelService: HotelService) {}

  onSearch(): void {
    const trimmedKeyword = this.keyword.trim();
    if (!trimmedKeyword) {
      alert('Please enter a search keyword');
      return;
    }

    this.isLoading = true;
    const useMock = true;

    if (useMock) {
      setTimeout(() => {
        this.hotels = this.getMockHotels().filter(h =>
          h.name.toLowerCase().includes(trimmedKeyword.toLowerCase()) ||
          h.location.toLowerCase().includes(trimmedKeyword.toLowerCase())
        );
        this.isLoading = false;
      }, 500);
    } else {
      this.hotelService.searchHotels(trimmedKeyword).subscribe({
        next: (res) => {
          this.hotels = res;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Search error:', err);
          alert('Failed to fetch hotels. Please try again.');
          this.isLoading = false;
        },
      });
    }
  }

  // ⭐ Font Awesome star rating logic
  getStarArray(rating: number): string[] {
    const stars: string[] = [];
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars.push('fas');
    if (half) stars.push('fas fa-star-half-alt');
    while (stars.length < 5) stars.push('far');
    return stars.map(prefix => `${prefix} fa-star`);
  }

  // 🧪 Mock hotel data with images
  getMockHotels(): HotelDTO[] {
    return [
      // Mumbai
      { id: 1, name: 'Skyline Luxury Hotel', location: 'Mumbai', pricePerNight: 3200, availableRooms: 12, rating: 4.5, imageUrl: 'https://t3.ftcdn.net/jpg/00/29/13/38/360_F_29133877_bfA2n7cWV53fto2BomyZ6pyRujJTBwjd.jpg' },
      { id: 2, name: 'Palm Grove Residency', location: 'Mumbai', pricePerNight: 3500, availableRooms: 9, rating: 4.4, imageUrl: 'https://media.istockphoto.com/id/104731717/photo/luxury-resort.jpg?s=612x612&w=0&k=20&c=cODMSPbYyrn1FHake1xYz9M8r15iOfGz9Aosy9Db7mI=' },
      { id: 3, name: 'HarborView Grand', location: 'Mumbai', pricePerNight: 4000, availableRooms: 7, rating: 4.6, imageUrl: 'https://media.istockphoto.com/id/119926339/photo/resort-swimming-pool.jpg?s=612x612&w=0&k=20&c=9QtwJC2boq3GFHaeDsKytF4-CavYKQuy1jBD2IRfYKc=' },

      // Goa
      { id: 4, name: 'Ocean Pearl Resort', location: 'Goa', pricePerNight: 4500, availableRooms: 8, rating: 4.8, imageUrl: 'https://media.istockphoto.com/id/903417402/photo/luxury-construction-hotel-with-swimming-pool-at-sunset.jpg?s=612x612&w=0&k=20&c=NyPC_c-wE3W_CImA4t57FpyGy6f428CYROd80jxVC4A=' },
      { id: 5, name: 'Serenity Sands Resort', location: 'Goa', pricePerNight: 4700, availableRooms: 6, rating: 4.6, imageUrl: 'https://media.istockphoto.com/id/907614450/photo/luxury-resort-hotel-with-swimming-pool-at-sunset.jpg?s=612x612&w=0&k=20&c=eUijzw-MkPw00HAw464I3mwa4b17yhrfvh5HiGZiEqo=' },
      { id: 6, name: 'Lagoon Breeze Villas', location: 'Goa', pricePerNight: 4200, availableRooms: 10, rating: 4.7, imageUrl: 'https://media.istockphoto.com/id/466737078/photo/resort-beach-in-brazil.jpg?s=612x612&w=0&k=20&c=m0QSX9hAiUzDnhT5BOTmHUEx62XfUgJ3K79E0yo5FyU=' },

      // Pune
      { id: 7, name: 'CozyCorner Inn', location: 'Pune', pricePerNight: 1800, availableRooms: 20, rating: 3.9, imageUrl: 'https://media.istockphoto.com/id/1319453433/photo/modern-luxury-house-with-private-infinity-pool-in-dusk.jpg?s=612x612&w=0&k=20&c=WDWGyEZfDp8Qi2OI6m9RrNPHdnj5EPVBLvVi0IP7K74=' },
      { id: 8, name: 'Heritage Haven', location: 'Pune', pricePerNight: 2000, availableRooms: 18, rating: 4.0, imageUrl: 'https://media.istockphoto.com/id/827319750/photo/hawaii-hotels-at-waikiki-beach.jpg?s=612x612&w=0&k=20&c=cK53jWFYqs8m6POo3qYWWv5_8K-ytYpT1_5KLUb0kds=' },
      { id: 9, name: 'Urban Bliss Residency', location: 'Pune', pricePerNight: 2300, availableRooms: 15, rating: 4.2, imageUrl: 'https://media.istockphoto.com/id/120480931/photo/resort-swimming-pool.jpg?s=612x612&w=0&k=20&c=UICNtgzh66BR_Di0z7kT3GSk3uhq6E3w9exrXnw8lWY=' },

      // Bangalore
      { id: 10, name: 'TechTown Suites', location: 'Banglore', pricePerNight: 2600, availableRooms: 14, rating: 4.2, imageUrl: 'https://media.istockphoto.com/id/507755522/photo/modern-tropical-villa.jpg?s=612x612&w=0&k=20&c=DnhXIS-hbqRnRkRr83OpyTFVnBOHQZZeyESO2FuB1Q4=' },
      { id: 11, name: 'Silicon Stay Inn', location: 'Banglore', pricePerNight: 2800, availableRooms: 10, rating: 4.3, imageUrl: 'https://media.istockphoto.com/id/656976496/photo/beautiful-swimming-pool-in-luxury-hotel.jpg?s=612x612&w=0&k=20&c=KGjHjij4nUWtWCw75JSU4sSYy3bgP3uRUD87E_3g1oY=' },
      { id: 12, name: 'GardenCity Comforts', location: 'Banglore', pricePerNight: 3100, availableRooms: 8, rating: 4.5, imageUrl: 'https://media.istockphoto.com/id/91505664/photo/beautiful-resort-pool-on-evening.jpg?s=612x612&w=0&k=20&c=Og-aXkveCteUWGcxR92eNMlhlZpdSEBiqscLq7sauZs=' },

      // Chennai
      { id: 13, name: 'Bayview Comfort Inn', location: 'Chennai', pricePerNight: 2900, availableRooms: 10, rating: 4.1, imageUrl: 'https://media.istockphoto.com/id/183320144/photo/large-luxury-retirement-habitations.jpg?s=612x612&w=0&k=20&c=QjXJiEnNbnJ72Qg5zW875qlmb7UFQz1T0LrjVJ37d6w=' },
      { id: 14, name: 'Marina Breeze Residency', location: 'Chennai', pricePerNight: 3100, availableRooms: 12, rating: 4.3, imageUrl: 'https://media.istockphoto.com/id/1453360515/photo/maldives-swimming-pool-at-tropical-island-resort-hotel-beach-with-palm-trees.jpg?s=612x612&w=0&k=20&c=sN50fWDWJLZaecO_5eH-15FO2Y1Yn2lJW-9X-vzZSqk=' },
      { id: 15, name: 'Southern Star Suites', location: 'Chennai', pricePerNight: 2700, availableRooms: 9, rating: 4.0, imageUrl: 'https://media.istockphoto.com/id/1390201340/photo/modern-luxury-villa-with-large-terrace-swimming-pool-sofa-and-lounge-chairs.jpg?s=612x612&w=0&k=20&c=8J2qSFoLSanqvRhXLuUoYzg1elAZks8VWSZBid5Sitg=' }
    ];
  }
}
