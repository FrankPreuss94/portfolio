import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    imports: [TranslatePipe],
    selector: 'app-testimonials',
    styleUrl: './testimonials.scss',
    templateUrl: './testimonials.html',
})
export class Testimonials {
    testimonials = [
        {
            text: 'testimonials.items.sven.text',
            author: 'Sven Primus',
            project: 'Join',
        },
        {
            text: 'testimonials.items.ron.text',
            author: 'Ron Ellrich',
            project: 'Join',
        },
        {
            text: 'testimonials.items.hermann.text',
            author: 'Hermann Ejrich',
            project: 'Travel Blog',
        },
    ];

    activeIndex = 0;

    direction: 'next' | 'previous' | null = null;

    isAnimating = false;

    next(): void {
        if (this.isAnimating) {
            return;
        }
        const nextIndex = (this.activeIndex + 1) % this.testimonials.length;
        this.startAnimation('next', nextIndex);
    }

    previous(): void {
        if (this.isAnimating) {
            return;
        }
        const previousIndex = (this.activeIndex - 1 + this.testimonials.length) % this.testimonials.length;
        this.startAnimation('previous', previousIndex);
    }

    goTo(index: number): void {
        if (this.isAnimating) {
            return;
        }
        if (index === this.activeIndex) {
            return;
        }
        const difference = (index - this.activeIndex + this.testimonials.length) % this.testimonials.length;
        if (difference === 1) {
            this.next();
        } else {
            this.previous();
        }
    }

    private startAnimation(direction: 'next' | 'previous', targetIndex: number): void {
        this.direction = direction;
        this.isAnimating = true;
        setTimeout(() => {
            this.activeIndex = targetIndex;
            this.direction = null;
            this.isAnimating = false;
        }, 500);
    }

    getPosition(index: number): 'left' | 'center' | 'right' {
        const difference = (index - this.activeIndex + this.testimonials.length) % this.testimonials.length;
        if (difference === 0) {
            return 'center';
        }
        if (difference === 1) {
            return 'right';
        }
        return 'left';
    }
}
