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
  },
})
export class Header {
  protected readonly themeService = inject(ThemeService);
  protected readonly languageService = inject(LanguageService);

  protected readonly mobileMenuOpen = signal(false);

  protected readonly navigation = [
    { path: '/', label: 'nav.home' },
    { path: '/journey', label: 'nav.journey' },
    { path: '/journal', label: 'nav.journal' },
  ] as const;

  protected readonly themeModes: readonly ThemeMode[] = ['light', 'dark', 'system'];

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected changeTheme(mode: ThemeMode): void {
    this.themeService.setTheme(mode);
    this.closeThemeMenu();
  }

  protected readonly themeMenuOpen = signal(false);

  private readonly themeControl = viewChild<ElementRef<HTMLElement>>('themeControl');

  protected toggleThemeMenu(): void {
    this.themeMenuOpen.update((open) => !open);
  }

  protected closeThemeMenu(): void {
    this.themeMenuOpen.set(false);
  }

  protected onDocumentClick(event: MouseEvent): void {
    const control = this.themeControl()?.nativeElement;

    if (control && event.target instanceof Node && !control.contains(event.target)) {
      this.closeThemeMenu();
    }
  }

  protected onThemeFocusOut(event: FocusEvent, control: HTMLElement): void {
    if (event.relatedTarget instanceof Node && !control.contains(event.relatedTarget)) {
      this.closeThemeMenu();
    }
  }
}
