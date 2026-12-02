# Growth Snapshots

Drop lightweight exports here before a twice-weekly growth review using a dated folder:

```text
growth/snapshots/YYYY-MM-DD/
  gsc-pages.csv          # Google Search Console -> Performance -> Pages (last 7 or 28 days)
  gsc-queries.csv        # Google Search Console -> Performance -> Queries
  gsc-indexing.txt       # Quick note or CSV of Indexed / Crawled-not-indexed / Discovered-not-indexed counts
  ga4-events.csv         # GA4 -> Reports -> Engagement -> Events (guide_cta_click, file_download, publish_success, etc.)
  cloudflare-usage.txt   # Peak daily Worker requests + D1 reads/writes on f.gic.mx
```

## Optional: Sister Properties (`gic.mx` Portfolio)
If you want the same review to cover your other properties, drop their GSC/GA4 exports in subfolders:

```text
growth/snapshots/YYYY-MM-DD/
  gic-mx/
  photofilters-gic-mx/
  onepageapps-gic-mx/
  excel-gic-mx/
```

The agent in `growth/AGENT_PROMPT.md` will automatically pick up the latest `YYYY-MM-DD` folder.
