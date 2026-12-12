# After launch

## First day
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live domain and redeploy
- [ ] Open `/sitemap.xml`, `/robots.txt` and `/opengraph-image` and check the domain
- [ ] Add the property in Google Search Console and verify it (DNS record)
- [ ] Submit `sitemap.xml` in Search Console
- [ ] Request indexing for the home page and three safari pages
- [ ] Add the site in Bing Webmaster Tools
- [ ] Test each page type at https://search.google.com/test/rich-results
- [ ] Send one test booking by WhatsApp and one by email

## First week
- [ ] Create a Google Business Profile (category: tour operator), matching name and phone exactly
- [ ] Add your website link to Facebook and TripAdvisor
- [ ] Run Lighthouse or PageSpeed Insights on mobile for the home page and one safari page.
      Targets: LCP under 2.5 s, CLS under 0.1, INP under 200 ms
- [ ] Test on a real mid-range Android phone and an iPhone
- [ ] If LCP is slow on a first visit, shorten or remove the intro animation
- [ ] Mark `cta_click` as a key event in GA4 (if used)

## Ongoing
- [ ] Ask happy guests for TripAdvisor and Google reviews (never offer rewards)
- [ ] Update the TripAdvisor rating, count and rank in `src/data/site.ts`
- [ ] Post real photos to Google Business Profile
- [ ] Check Search Console queries monthly and improve the matching pages
- [ ] Get listed by hotels and guesthouses in Sigiriya and Dambulla
- [ ] Keep dependencies updated (`npm outdated`)
