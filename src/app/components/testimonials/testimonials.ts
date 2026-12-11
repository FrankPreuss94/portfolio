import { Component } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-testimonials',
    styleUrl: './testimonials.scss',
    templateUrl: './testimonials.html',
})
export class Testimonials {
    testimonials = [
        {
            text: "Frank has an aura. He's the kind of guy who walks into a room and suddenly gets everyone motivated. His communication skills are always spot on. Beyond that, Frank is a true problem solver. You can trust him with any task – he'll never drop the ball or lose control. He sees challenges as opportunities to improve, grow, and learn. I had the pleasure of working with Frank during a bootcamp, where we spent five weeks building our own Kanban board from scratch. With someone like him on your team, you can sleep soundly over the weekend, knowing your project is in good hands.",
            author: 'Sven Primus - Team Partner (Join)',
        },
        {
            text: "No problem is too big for Frank. He always approaches tasks in a solution-oriented, creative, and thorough manner. On top of that, he is completely reliable: whenever he says, 'I'll take care of it,' you can count on him without a doubt. At the same time, his composed nature fosters a pleasant and productive team atmosphere that benefits everyone. I had the pleasure of spending five weeks building a Kanban board application with him during a frontend bootcamp - and thanks to his dedication, the outcome turned out far better than it ever could have without him.",
            author: 'Ron Ellrich - Team Partner (Join)',
        },
        {
            text: "Working with Frank on our travel blog was a great experience. He is incredibly reliable – whenever he took on a task, I knew it would be done on time and done right. His clean, well-structured approach to coding made the project easier to build on and maintain, and it showed how much care he puts into his work. Beyond his technical skills, Frank is a pleasure to work with: friendly, collaborative, and always willing to help. We had a lot of fun along the way, and I'd gladly team up with him again at any time.",
            author: 'Hermann Ejrich - Team Partner (Travel Blog)',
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
