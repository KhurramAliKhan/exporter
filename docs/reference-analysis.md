# Reference site analysis

Reviewed 26 November 2026. Public evidence was limited to pages discoverable without credentials, especially the [inventory listing](https://stgroupofcompanies.com/listings?type_id=34) and a representative [vehicle detail page](https://stgroupofcompanies.com/vehicle/2019-isuzu-forward-freezer-truck). No third-party code or assets were copied.

| Area | Observable reference behavior | ST Group platform direction |
|---|---|---|
| Inventory discovery | Listing pages can be narrowed by type and make; results expose stock ID and price. | Retain category/make discovery, add dependent models, comprehensive category-aware filters, URL persistence, sorting, pagination, skeletons, and empty states. |
| Inventory taxonomy | Public results include cars and commercial truck types such as box and cargo-crane trucks. | First-class cars, trucks, machinery, parts, accessories, and administrator-defined descendants. |
| Product details | Detail pages expose multiple attributes, stock identity, price, descriptive copy, and equipment details. | Add accessible gallery, status, normalized specifications, inquiry, WhatsApp, share, favorites, related stock, and product structured data. |
| Search | Public listing URLs demonstrate type/make query parameters. | Server-side keyword and faceted search backed by PostgreSQL full-text search; bookmarkable URL state. |
| Inquiry | The public product presentation supports a sales-oriented discovery journey. | Explicit web/native inquiry forms, guest spam controls, source attribution, staff assignment, notes, and status workflow. |
| Visual design | Image-led automotive catalogue with dense inventory information. | Original navy/charcoal system, clearer hierarchy, responsive cards, accessible controls, and native Android patterns. |

## Not verifiable

Authenticated customer features, administrative tools, authorization rules, data model, API behavior, upload security, analytics, accessibility conformance, and internal inquiry workflow were not publicly accessible during review. They are therefore treated as new requirements from the project brief, not claimed reference features. Exact live filter behavior and complete site navigation should be re-audited in a browser before final UI acceptance because search indexing exposes only part of an interactive site.
