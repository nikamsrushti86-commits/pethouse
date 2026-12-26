
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './user-footer.html',
  styleUrl: './user-footer.css'
})
export class UserFooter {
  currentYear = new Date().getFullYear();
}
