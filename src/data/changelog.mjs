import {changelogSlugs,labelFromSlug} from './observed-routes.mjs';
// Slug-derived labels; no original article content, dates or categories.
export const entries=Object.freeze(changelogSlugs.map(slug=>({id:slug,slug,title:labelFromSlug(slug),category:'unclassified'})));
