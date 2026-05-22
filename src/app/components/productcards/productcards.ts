import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-productcards',
  imports: [RouterLink],
  templateUrl: './productcards.html',
  styleUrl: './productcards.css',
})
export class Productcards {
  @Input() data: any;
}
