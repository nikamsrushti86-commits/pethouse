
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-guest-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './guest-footer.html',
  styleUrl: './guest-footer.css'
})
export class GuestFooter {
  currentYear = new Date().getFullYear();
}
