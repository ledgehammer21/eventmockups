# The Rounds: embeddable events widget (prototype)

One shared events calendar for Rev, Otto and Honcho. Events are entered once and shown on all three property sites.

## Embed

Add this to a page on each site (YOOtheme HTML element):

```html
<div id="the-rounds" data-feed="FEED_URL"></div>
<script src="https://HOST/rounds.js" defer></script>
```

Optional attributes on the `div`:

| Attribute | Purpose |
| --- | --- |
| `data-building="rev\|otto\|honcho"` | Open pre-filtered to one building |
| `data-today="YYYY-MM-DD"` | Pin "today" (demo only; remove in production) |

The widget renders in a shadow root, so the site theme's CSS does not affect it and its CSS does not leak out. It loads Libre Franklin from Google Fonts and reads logos from `assets/` next to `rounds.js`. Event pages use the URL hash (`#rounds-<slug>`), so they can be linked directly.

## Feed

The widget expects the standard WordPress REST shape for a custom post type with embedded featured media, for example:

`https://MASTER-SITE/wp-json/wp/v2/rounds_event?per_page=100&_embed`

Fields read per event (see `events.json` for a full sample):

| Field | Source | Example |
| --- | --- | --- |
| `slug` | post slug | `trivia-night` |
| `title.rendered` | post title | `Trivia Night` |
| `content.rendered` | post body (tags are stripped) | one or two sentences |
| `acf.event_date` | custom field | `2026-12-03` |
| `acf.start_time` | custom field, 24h | `19:00` |
| `acf.building` | custom field | `rev`, `otto` or `honcho` |
| `acf.space` | custom field | `Community Lounge` |
| `acf.category` | custom field | `Social` |
| `acf.partiful_url` | custom field | the event's Partiful link |
| `acf.featured` | custom field, boolean | `true` on one event |
| `_embedded["wp:featuredmedia"][0].source_url` | featured image | image URL, optional |

Past events are hidden automatically. With no featured image, the event shows its building's color and logo.

## Event images

Staff design the poster in Partiful, then upload the same file as the event's featured image. There is no official Partiful API, so nothing syncs it.

Optional, untested: on save, fetch the public Partiful URL server-side and read its preview image (for example an `og:image` tag) into the featured image, so staff only paste the link. This would only work for public events and could break if Partiful changes its pages, so the manual upload should stay as the fallback.

## Open questions for Resi

1. Can a custom script run in a YOOtheme HTML element on these sites, or is an iframe required?
2. Can one site host an Events post type with the fields above, exposed through the REST API (custom fields shown in REST)?
3. Can that feed be read from the other two domains (cross-origin GET)?
4. Where should `rounds.js` and its assets be hosted: on one of the sites, or separately?
5. Does any caching or security layer on the sites block REST requests or third-party scripts?
6. Is the optional poster fetch from the Partiful link (see Event images) feasible on your hosting?

## Not in this prototype

- Real events, images and Partiful links (placeholders throughout)
- Licensed brand fonts
- Any sync from Partiful. Partiful has no official API that we could find, so the Partiful link is pasted into each event by staff.
