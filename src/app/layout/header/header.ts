import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideChevronDown,
  LucideChevronRight,
  LucideMenu,
  LucideMonitor,
  LucideMoon,
  LucideSun,
  LucideX,
} from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { ThemeMode } from '../../core/models/theme.model';
import { LanguageService } from '../../core/services/language.service';
import { ReadingProgressService } from '../../core/services/reading-progress.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    LucideSun,
    LucideMoon,
    LucideMonitor,
    LucideMenu,
    LucideX,
    LucideChevronDown,
    LucideChevronRight,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onDocumentEscape($event)',
  },
})
export class Header {
  protected readonly themeService = inject(ThemeService);
  protected readonly languageService = inject(LanguageService);

  protected readonly mobileMenuOpen = signal(false);
  protected readonly themeMenuOpen = signal(false);

  private readonly mainNavigation = viewChild<ElementRef<HTMLElement>>('mainNavigation');

  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  private readonly themeControl = viewChild<ElementRef<HTMLElement>>('themeControl');

  private readonly themeButton = viewChild<ElementRef<HTMLButtonElement>>('themeButton');
  protected readonly readingProgress = inject(ReadingProgressService);

  protected readonly navigation = [
    { path: '/', label: 'nav.home' },
    { path: '/journey', label: 'nav.journey' },
    { path: '/journal', label: 'nav.journal' },
  ] as const;

  protected readonly themeModes: readonly ThemeMode[] = ['light', 'dark', 'system'];

  protected toggleMobileMenu(): void {
    this.closeThemeMenu();
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected toggleThemeMenu(): void {
    this.closeMobileMenu();
    this.themeMenuOpen.update((open) => !open);
  }

  protected closeThemeMenu(): void {
    this.themeMenuOpen.set(false);
  }

  protected changeTheme(mode: ThemeMode): void {
    this.themeService.setTheme(mode);
    this.closeThemeMenu();
  }

  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target;

    if (!(target instanceof Node)) {
      return;
    }

    if (this.themeMenuOpen()) {
      const control = this.themeControl()?.nativeElement;

      if (control && !control.contains(target)) {
        this.closeThemeMenu();
      }
    }

    if (this.mobileMenuOpen()) {
      const navigation = this.mainNavigation()?.nativeElement;
      const button = this.menuButton()?.nativeElement;

      const clickedInsideNavigation = navigation?.contains(target);
      const clickedMenuButton = button?.contains(target);

      if (!clickedInsideNavigation && !clickedMenuButton) {
        this.closeMobileMenu();
      }
    }
  }

  protected onDocumentEscape(event: Event): void {
    if (this.themeMenuOpen()) {
      event.preventDefault();
      this.closeThemeMenu();
      this.themeButton()?.nativeElement.focus();
      return;
    }

    if (this.mobileMenuOpen()) {
      event.preventDefault();
      this.closeMobileMenu();
      this.menuButton()?.nativeElement.focus();
    }
  }

  protected onThemeFocusOut(event: FocusEvent, control: HTMLElement): void {
    if (event.relatedTarget instanceof Node && !control.contains(event.relatedTarget)) {
      this.closeThemeMenu();
    }
  }
}
