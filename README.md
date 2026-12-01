# Distributions devroom at FOSDEM

This is the source for a small community website about the Distributions devroom at FOSDEM. It has a landing page with the current year's important dates and a history section with the schedule, coordinators, recordings, and slides for every year since the devroom started in 2010.

It's a static [Hugo](https://gohugo.io/) site with no database. All of the content lives in JSON data files, so updating it mostly means editing data, not templates.

This site is run by the devroom organizers. It isn't an official FOSDEM website.

## Run it locally

Install Hugo (on a Mac, `brew install hugo`; on AlmaLinux and other Enterprise Linux systems, use the release binary from the [Hugo releases page](https://github.com/gohugoio/hugo/releases)), then run this from the repository root:

```
./dev.sh
```

Open http://localhost:1317/ to see the site. Hugo rebuilds the pages as you edit. The site uses port 1317 instead of Hugo's default 1313 so it can run next to other local Hugo sites. To use a different port, set `DEV_PORT` (for example, `DEV_PORT=1400 ./dev.sh`).

The site is tested with Hugo 0.163.2, and the deploy workflow pins the same version. When you upgrade Hugo locally, update `HUGO_VERSION` in `.github/workflows/hugo.yml` to match.

The site follows the reader's system light or dark setting until they pick one with the theme toggle. After that, their choice is saved in the browser.

## Deploy

The workflow in `.github/workflows/hugo.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, under Pages, set the source to "GitHub Actions". The workflow sets the base URL automatically, so the site works on a project page (`https://<org>.github.io/<repo>/`) or a custom domain.

The site is served at https://distroroom.org/. The custom domain is set in the repository's Pages settings, so there's no `CNAME` file. The domain's DNS (at Namecheap) has the four GitHub Pages `A` records and four `AAAA` records on the bare domain, and a `CNAME` from `www` to `bennyvasquez.github.io`. GitHub redirects `www.distroroom.org` to `distroroom.org`. The domain is also verified in the repository owner's GitHub account settings, under Pages, which stops anyone else from using it for their own Pages site.

## Where things live

| What | File |
| --- | --- |
| Important dates, current call for proposals, links, header photo, and which year's organizers show on the home page | `data/current.json` |
| One file per year: schedule, coordinators, description, photos | `data/years/yYYYY.json` |
| The "Before 2010" page | `data/before2010.json` |
| Spellings on the speaker page that belong to one person | `data/speaker_groups.json` |
| Speakers' website and profile links | `data/speaker_links.json` |
| Platforms those links can use, and their icons | `data/speaker_platforms.json` and `layouts/partials/icons/` |
| Mailing list, Matrix space, and other site-wide links | `hugo.toml` under `[params]` |
| Photos | `static/images/YYYY/` |
| Page templates | `layouts/` |
| Styles (dark and light palettes) and the site script | `assets/css/site.css` and `assets/js/site.js`. Hugo minifies them and adds a content fingerprint to their file names, so browsers pick up changes right after a deploy. |

Each year also needs a small page file at `content/history/YYYY.md` with the year in its front matter. Copy an existing one.

## Updating for a new year

1. Copy `content/history/2027.md` to the new year and change the year.
2. Copy `data/years/y2027.json` to the new year. Set `"upcoming": true`, fill in the organizers, and leave `talks` empty until the schedule is published.
3. Update `data/current.json` with the new dates and call for proposals link, and set `year` to the new year. The home page uses it in the "Important dates" heading and to pick which organizers to show. If you have a newer photo for the home page header, change `hero` too (its file, size, alt text, caption, credit, and license).
4. Once FOSDEM publishes the devroom page, set `track_url`. After FOSDEM, fill in the talks from the FOSDEM schedule export (`https://fosdem.org/YYYY/schedule/xml`), remove `"upcoming"`, and add photos with credits.

Each talk looks like this:

```json
{
  "date": "2026-02-01",
  "start": "09:00",
  "end": "09:05",
  "room": "UB2.147",
  "title": "Distributions DevRoom: Opening Remarks",
  "subtitle": "",
  "speakers": ["Justin Wheeler", "Shaun McCance"],
  "url": "https://archive.fosdem.org/2026/schedule/event/LTWUNJ-distro-devroom-opening-remarks/",
  "video": "https://video.fosdem.org/...",
  "slides": [{ "label": "Slides", "url": "https://..." }]
}
```

## Speaker directory

The Speakers page (`/speakers/`) is built from the talks in every `data/years/yYYYY.json` file, so a new year's speakers show up as soon as its talks are filled in. Each person is listed with their number of talks and links to the years they spoke. Someone who gave two talks in one year counts twice. The table starts sorted by name as written, ignoring capitalization, and readers can select the Name or Talks heading to re-sort it (the script is in `assets/js/site.js`; without JavaScript the table stays in name order).

The schedules keep each name exactly as FOSDEM published it, so one person can appear under more than one spelling (for example, "Scott McCarty" and "Scott Mccarty"). To list those spellings as one person, add them as a group in `data/speaker_groups.json`. The page shows every spelling in the order it first appeared, so a wrong grouping is easy to spot and report.

### Speaker links

Speakers, or people who know them, can add links to a website or profiles, and the page shows them as small icons after the name. Nothing is added unless someone asks for it. There are two ways in: edit `data/speaker_links.json` in a pull request, or open an issue with the "Add speaker links" form (`.github/ISSUE_TEMPLATE/speaker-links.yml`), and an organizer adds the links.

Each entry uses the name exactly as the Speakers page shows it. Any of a person's spellings works.

```json
{
  "speakers": [
    {
      "name": "Scott McCarty",
      "links": [
        { "platform": "website", "url": "https://example.org/" },
        { "platform": "mastodon", "url": "https://example.social/@example" }
      ]
    }
  ]
}
```

The build fails, so a mistake never reaches the live site, if a name doesn't match a speaker, a platform isn't in `data/speaker_platforms.json`, or a URL doesn't start with `https://`.

The platforms are: `website`, `mastodon`, `bluesky`, `github`, `gitlab`, `codeberg`, `linkedin`, and `x`.

### Adding a platform

1. Add an entry to `data/speaker_platforms.json`. The key is what goes in `platform`, and `label` is the name screen readers and tooltips use. For example: `"forgejo": { "label": "Forgejo" }`.
2. Add the icon as `layouts/partials/icons/<key>.html`. The brand icons come from [Simple Icons](https://simpleicons.org/), which is CC0. Download the SVG, and copy one of the existing icon files, replacing its path with the new icon's path. Keep `class="icon"`, `fill="currentColor"`, and `aria-hidden="true"` so it matches the other icons and stays hidden from screen readers.
3. Add the platform to the list above and to the "Links" description in `.github/ISSUE_TEMPLATE/speaker-links.yml`.

## Where the history came from

- **Schedules (2012 to 2026):** FOSDEM's published schedule XML for each year on archive.fosdem.org. Talk links point to each event's page on the archive, and video links point to video.fosdem.org.
- **Schedules (2010 and 2011):** the devroom pages on archive.fosdem.org, which predate the XML export. The 2010 video links come from video.fosdem.org. No 2011 recordings for this devroom are listed there.
- **Devroom descriptions:** the description shown on each year's FOSDEM devroom page, which the [FOSDEM website repository](https://github.com/FOSDEM/website) also keeps from 2018 on.
- **Coordinators:** calls for proposals on the FOSDEM mailing list, the devroom mailing list archive, the devroom's opening and closing remarks sessions, and the 2024 devroom proposal. Each year page lists its coordinators together and links the announcements under Sources. The `source` and `source_url` fields on each organizer in the year files record where each name came from, for maintainers; the site doesn't show them. To add a Sources link beyond the devroom page and call for proposals, add it to that year's `extra_sources` list (see `data/years/y2024.json`).
- **Names:** speakers are listed under their current names where they've publicly changed them (for example, Justin Wheeler, formerly Justin W. Flory).

The coordinator lists for 2010 and 2021, and possibly 2025, are incomplete. Corrections are welcome on the mailing list or as pull requests.

## Photos

See `PHOTO-PERMISSIONS.md` for every photo on the site, who took it, and whether permission has been confirmed.
