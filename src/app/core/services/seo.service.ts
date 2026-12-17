import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

import { SITE_CONFIG } from '../constants/site.config';
import { JournalEntry, JournalState } from '../models/journal.model';
import { LanguageService } from './language.service';

type SeoPage = 'home' | 'journey' | 'journal';

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);

  setPage(page: SeoPage): void {
    const language = this.languageService.language();
    const name = this.translate.instant('brand.name');
    const pageTitle = this.translate.instant(`seo.${page}.title`);

    this.applyMetadata(
      {
        title: page === 'home' ? `${name} | ${pageTitle}` : `${pageTitle} | ${name}`,
        description: this.translate.instant(`seo.${page}.description`),
        path: page === 'home' ? '/' : `/${page}`,
      },
      language,
    );
  }

  setNotFound(): void {
    const language = this.languageService.language();
    const name = this.translate.instant('brand.name');

    this.applyMetadata(
      {
        title: `${this.translate.instant('notFound.seoTitle')} | ${name}`,
        description: this.translate.instant('notFound.description'),
        path: '',
        noIndex: true,
      },
      language,
    );
  }

  setArticle(
    entry: JournalEntry | null,
    slug: string | null,
    status: JournalState['status'],
  ): void {
    const language = this.languageService.language();
    const name = this.translate.instant('brand.name');

    const path = slug ? `/journal/${encodeURIComponent(slug)}` : '/journal';

    if (entry) {
      this.applyMetadata(
        {
          title: `${entry.title[language]} | ${name}`,
          description: entry.excerpt[language],
          path,
          type: 'article',
        },
        language,
      );

      return;
    }

    const notFound = status === 'ready';

    this.applyMetadata(
      {
        title: notFound
          ? `${this.translate.instant('journal.details.notFoundTitle')} | ${name}`
          : `${this.translate.instant('seo.journal.title')} | ${name}`,
        description: this.translate.instant(
          notFound ? 'journal.details.notFoundDescription' : 'seo.journal.description',
        ),
        path,
        noIndex: notFound,
      },
      language,
    );
  }

  private applyMetadata(metadata: PageMetadata, language: 'en' | 'ar'): void {
    this.title.setTitle(metadata.title);

    this.setMeta('name', 'description', metadata.description);
    this.setMeta('name', 'robots', metadata.noIndex ? 'noindex, follow' : 'index, follow');

    this.setMeta('name', 'author', SITE_CONFIG.name);

    this.setMeta('property', 'og:title', metadata.title);
    this.setMeta('property', 'og:description', metadata.description);
    this.setMeta('property', 'og:type', metadata.type ?? 'website');
    this.setMeta('property', 'og:site_name', SITE_CONFIG.siteName);
    this.setMeta('property', 'og:locale', language === 'ar' ? 'ar_EG' : 'en_US');

    this.setMeta('name', 'twitter:card', 'summary_large_image');
    this.setMeta('name', 'twitter:title', metadata.title);
    this.setMeta('name', 'twitter:description', metadata.description);

    this.updateCanonical(metadata.noIndex ? null : metadata.path);

    this.updateSocialImage();
  }

  private setMeta(attribute: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag(
      {
        [attribute]: key,
        content,
      },
      `${attribute}="${key}"`,
    );
  }

  private updateCanonical(path: string | null): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!SITE_CONFIG.url || !path) {
      canonical?.remove();
      this.meta.removeTag('property="og:url"');

      return;
    }

    const url = new URL(path, SITE_CONFIG.url).href;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';

      this.document.head.appendChild(canonical);
    }

    canonical.href = url;

    this.setMeta('property', 'og:url', url);
  }

  private updateSocialImage(): void {
    if (!SITE_CONFIG.url) return;

    const imageUrl = new URL(SITE_CONFIG.socialImage, SITE_CONFIG.url).href;

    this.setMeta('property', 'og:image', imageUrl);

    this.setMeta('property', 'og:image:width', String(SITE_CONFIG.socialImageWidth));

    this.setMeta('property', 'og:image:height', String(SITE_CONFIG.socialImageHeight));

    this.setMeta('property', 'og:image:alt', SITE_CONFIG.socialImageAlt);

    this.setMeta('name', 'twitter:image', imageUrl);

    this.setMeta('name', 'twitter:image:alt', SITE_CONFIG.socialImageAlt);
  }
}
