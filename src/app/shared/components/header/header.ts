import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
    imports: [RouterLink, TranslatePipe],
    selector: 'app-header',
    styleUrl: './header.scss',
    templateUrl: './header.html',
})
export class Header {
    menuOpen = false;
    headerScrolled = false;
    language: 'en' | 'de' = 'en';
    private translate = inject(TranslateService);

    constructor() {
        const savedLanguage = window.localStorage.getItem('portfolio-language');

        if (savedLanguage === 'en' || savedLanguage === 'de') {
            this.language = savedLanguage;
            this.translate.use(savedLanguage);
        }
    }

    @HostListener('window:scroll')
    onWindowScroll() {
        const hero = document.querySelector('.hero');
        if (!hero) {
            return;
        }
        this.headerScrolled = window.scrollY >= hero.clientHeight;
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent) {
        const target = event.target as HTMLElement;
        if (this.menuOpen && !target.closest('.mobile_nav') && !target.closest('.menu_button')) {
            this.closeMenu();
        }
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }

    closeMenu() {
        this.menuOpen = false;
    }

    toggleLanguage() {
        this.language = this.language === 'en' ? 'de' : 'en';
        window.localStorage.setItem('portfolio-language', this.language);
        this.translate.use(this.language);
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
