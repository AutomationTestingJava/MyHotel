import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-services',
  imports: [CommonModule ],
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
@Input() icon!: string;         
  @Input() title!: string;        
  @Input() description!: string;  
}
