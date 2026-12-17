# SEO configuration and launch

The confirmed production website address is `https://hpge.co.zm`. Canonical
URLs, social metadata, structured data, `sitemap.xml`, and `robots.txt` all use
this HTTPS hostname without `www`.

If the domain changes in the future, replace `https://hpge.co.zm` in all six
main HTML files, `sitemap.xml`, and `robots.txt`.

The company name is **High Power Green Energy Zambia Limited**, matching the
existing footers and Contact page; **HPGE** is its alternate name. Confirm the
name with the company before launch.

## Included

- Unique page titles and descriptions in the HTML, available without JavaScript.
- Absolute canonical URLs, Open Graph metadata and Twitter card metadata.
- Homepage `Organization` and `WebSite` JSON-LD linking HPGE to its Facebook page.
- A sitemap listing the six public pages, referenced from `robots.txt`.
- A `404.html` page excluded from indexing. Cloudflare Pages uses this to return
  a real 404 for unknown paths instead of serving the homepage as a fallback.

## Cloudflare Pages

Deploy the contents of `HPGE_Website` as the site's root. If deploying from a
repository, use `HPGE_Website` as the output directory; no build command is
required for these static files.

The canonical URLs and sitemap use `/`, `/about`, `/solutions`, `/projects`,
`/leadership`, and `/contact`. Cloudflare Pages automatically redirects `.html`
requests to their extensionless URLs. Existing `.html` navigation links are
retained so the six main pages also work when opened directly from disk.

If using a different host, ensure those extensionless routes serve the matching
HTML files, or change the canonical URLs and sitemap to match that host's routes.

## After connecting the production domain

1. Check that all six canonical URLs return HTTP 200 over HTTPS. Check that
   `/index.html` and the other `.html` URLs redirect to the preferred URLs.
2. Check that `/robots.txt` and `/sitemap.xml` are accessible, and an unknown URL
   returns HTTP 404. Confirm the production site has no `noindex` response header
   or bot challenge preventing Google from accessing it.
3. Choose a single production hostname and configure redirects from alternative
   hosts, including the project's `pages.dev` address where applicable.
4. Add a Domain property in Google Search Console. Add Google's verification
   record to the domain's DNS, then submit `https://hpge.co.zm/sitemap.xml`.
5. Use Search Console URL Inspection to inspect the homepage and request
   indexing. Monitor the indexing report after deployment.
6. Validate the published homepage with Google's Rich Results Test and check
   social sharing previews. Keep the company name and website address consistent
   on the Facebook Page and any eligible Google Business Profile.

Search visibility and ranking are decided by Google. These changes help search
engines discover and understand the site; they do not guarantee indexing,
ranking, or a particular search result layout.

## References

- [Cloudflare Pages routing and 404 behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Google organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google site names](https://developers.google.com/search/docs/appearance/site-names)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Requesting indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
