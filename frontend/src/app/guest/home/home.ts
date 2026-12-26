
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GuestNavbar } from '../guest-navbar/guest-navbar';
import { GuestFooter } from '../guest-footer/guest-footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    GuestNavbar,
    GuestFooter
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
