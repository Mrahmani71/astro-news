import { SITE } from "../config";
import { ckb } from "./ckb";

// English defaults (keys match ckb.ts)
const en = {
  // Navigation
  "nav.home": "Home",
  "nav.articles": "Articles",
  "nav.technology": "Technology",
  "nav.programming": "Programming",
  "nav.lifestyle": "Lifestyle",
  "nav.productivity": "Productivity",
  "nav.health": "Health",
  "nav.finance": "Finance",
  "nav.about_us": "About us",
  "nav.categories": "Categories",
  "nav.authors": "Authors",
  "nav.contact": "Contact",
  "nav.privacy": "Privacy",
  "nav.terms": "Terms",
  "nav.cookie_policy": "Cookie Policy",
  "nav.rss": "RSS",
  "nav.sitemap": "Sitemap",
  "nav.other_pages": "Other Pages",
  "nav.view_all": "View all",

  // Footer
  "footer.astro_news": "Astro News",
  "footer.built_with": "A news website built with",
  "footer.social_media": "Social Media:",

  // Pagination
  "pagination.next": "Next",
  "pagination.previous": "Previous",

  // Search
  "search.label": "Search",
  "search.placeholder": "Search...",
  "search.clear": "Clear",
  "search.load_more": "Load more",
  "search.search_label": "Search this site",
  "search.filters_label": "Filters",
  "search.zero_results": "No results found for [SEARCH_TERM]",
  "search.many_results": "[COUNT] results found for [SEARCH_TERM]",
  "search.one_result": "[COUNT] result found for [SEARCH_TERM]",
  "search.alt_search": "No results found for [SEARCH_TERM]. Showing results for [DIFFERENT_TERM] instead",
  "search.search_suggestion": "No results found for [SEARCH_TERM]. Try one of the following searches:",
  "search.searching": "Searching for [SEARCH_TERM]...",

  // Views (MDX overrides)
  "view.search.title": "Search",
  "view.search.description": "Search articles in the Astro News.",
  "view.search.header_title": "Search Articles",

  "view.404.title": "404 - Page Not Found",
  "view.404.description": "Page not found.",
  "view.404.hero_title": "404 - Page Not Found",
  "view.404.hero_description": "Oops! The page you're looking for doesn't exist.",
  "view.404.return_home": "Return to Homepage",
};

export type TranslationKey = keyof typeof ckb;

export function t(key: TranslationKey | string): string {
  if (SITE.locale === "ckb") {
    // @ts-ignore
    return ckb[key] || en[key] || key;
  }
  // @ts-ignore
  return en[key] || key;
}
