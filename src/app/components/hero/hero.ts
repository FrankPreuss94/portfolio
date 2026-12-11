import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    imports: [RouterLink, TranslatePipe],
    selector: 'app-hero',
    styleUrl: './hero.scss',
    templateUrl: './hero.html',
})
export class Hero {
    bannerItems: string[] = [
        'hero.banner.remote',
        'hero.banner.role',
        'hero.banner.location',
        'hero.banner.availability',
    ];

    bannerCopies: number[] = [0, 1, 2];
}
