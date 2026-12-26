
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-guest-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './guest-navbar.html',
  styleUrl: './guest-navbar.css'
})
export class GuestNavbar {}
