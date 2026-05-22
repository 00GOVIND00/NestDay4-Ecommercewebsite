import { Component } from '@angular/core';
import { Herosection } from "../../components/herosection/herosection";

@Component({
  selector: 'app-home',
  imports: [Herosection],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
