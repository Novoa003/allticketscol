import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  toggleMenu() {
    const menu = document.getElementById('navbarMenu');
    const overlay = document.getElementById('overlay');

    if (menu && overlay) {
      menu.classList.toggle('active');
      overlay.classList.toggle('active');
    }
  }
}


