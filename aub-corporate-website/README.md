# AUB Scientific Corporate Website — Launch Starter

Static, responsive multi-page website for AUB Scientific Computing & Bioinformatics Limited.

## Included
- Home, About, Services, Research, Work, Academy, Team, Partnerships, Careers, Contact, Privacy and Terms pages
- Responsive styling and mobile navigation
- Basic SEO metadata, favicon, robots.txt and sitemap.xml
- Contact form that opens a prefilled email to aubscientific@gmail.com

## Important current limitations
- The contact form does NOT save data to Supabase or send mail automatically. It opens the visitor's email application.
- Privacy and terms pages are draft templates and require legal review.
- Do not publish unverified credentials, client logos, case studies, partner names or outcome claims.
- Do not invite visitors to upload confidential datasets or patient information.
- No secrets, database keys or credentials belong in this static website.

## Preview
Open `index.html` in a browser. No build step is required.

## Deploy with Cloudflare Pages
1. Create a GitHub repository owned by AUB, e.g. `aub-corporate-website`.
2. Upload the contents of this folder to the repository root (index.html must be at the root).
3. In Cloudflare Dashboard choose Workers & Pages > Create > Pages > Connect to Git.
4. Select the repository.
5. Framework preset: None.
6. Build command: leave blank.
7. Build output directory: `.`.
8. Deploy and test the generated `*.pages.dev` address.
9. Connect `aubscientific.com` only after the preview passes tests and the domain is registered. Follow Cloudflare's displayed DNS instructions exactly.
10. Do not alter MX, SPF, DKIM or DMARC email records while configuring website DNS.

## Next development milestone
Connect a Supabase backend using reviewed SQL migrations, RLS policies and a server-side/edge function. Never expose a Supabase service-role key in browser JavaScript.
