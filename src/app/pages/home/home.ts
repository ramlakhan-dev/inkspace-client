import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { MatIconModule } from '@angular/material/icon';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Navbar, Footer, MatIconModule, RouterLink],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {}
