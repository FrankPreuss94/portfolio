import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {

  bannerItems: string[] = [
    'Available for remote work',
    'Frontend Developer',
    'Based in Essen',
    'Open to work'
  ];

  bannerCopies: number[] = [0, 1, 2];
}
