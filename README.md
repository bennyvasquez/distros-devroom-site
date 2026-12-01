# Distributions devroom at FOSDEM

This is the source for a small community website about the Distributions devroom at FOSDEM. It has a landing page with the current year's important dates and a history section with the schedule, coordinators, recordings, and slides for every year since the devroom started in 2010.

It's a static [Hugo](https://gohugo.io/) site with no database. All of the content lives in JSON data files, so updating it mostly means editing data, not templates.

This site is run by the devroom organizers. It isn't an official FOSDEM website.

## Known gaps

These are the places where the site is missing something we know about. If you can fill one in, please open an issue or a pull request on this repository.

- **Coordinators:** the 2010 FOSDEM page lists the participating projects but not the coordinators, so that year has none listed. The 2021 list has only Vipul Siddharth, who sent the call for proposals, and the 2025 list may be missing people.
- **2011 recordings:** video.fosdem.org has no recordings from this devroom for 2011.
- **One 2015 video:** the recording of "Can distros make the link?" exists on video.fosdem.org, but FOSDEM's download mirror can't serve it because of the question mark in its file name. We've removed the link until that's fixed ([#3](https://github.com/bennyvasquez/distros-devroom-site/issues/3)); when it is, restore the `video` field for that talk in `data/years/y2015.json` and add one to `video_count`.
- **One 2016 slide deck:** the slides for the arm64 talk on wookware.org are gone, and the Wayback Machine has no copy, so the talk has no slides link.
- **Archived slides:** one 2017 deck and one 2018 deck now come from the Wayback Machine, because the originals are gone. They're labeled "Slides (archived copy)".
- **Logos:** Red Hat Enterprise Linux ([#1](https://github.com/bennyvasquez/distros-devroom-site/issues/1)) and Rocky Linux ([#2](https://github.com/bennyvasquez/distros-devroom-site/issues/2)) show their names only, because both projects' trademark policies require written permission to use their logos. We couldn't find any logo for Illumian or ParticleOS. See `LOGOS.md`.
- **Logo dates and sources we're not sure of:** a few logos may not match what the project used in the year it appeared here.
  - ALT Linux's only talk is from 2019, but the logo shown is the 2010 company logo. By 2019, ALT's distributions may have used Basealt's "Alt" branding instead.
  - The years Chakra Linux, Apertis and Eclipse Oniro adopted their logos are estimates.
  - Zentyal's logo is a 2021 SVG of the design its website used in 2011. The two were compared as files, not visually.
  - YunoHost had no graphic logo in 2013, when it appeared here, so the 2013 page shows its 2014 logo.
  - OpenHarmony's 2021 wordmark is a Wikimedia Commons recreation, and rde's logo is its Open Collective avatar, which may not be an official logo.
- **Distribution tags:** each talk's distributions come from its FOSDEM title and abstract, or from the speaker's FOSDEM bio when the abstract doesn't name one. A handful of talks have no abstract at all, so they may be missing tags.

## Run it locally

You need Hugo 0.158 or newer. The site is tested with Hugo 0.163.2, and the deploy workflow pins the same version. When you upgrade Hugo locally, update `HUGO_VERSION` in `.github/workflows/hugo.yml` to match.

On a Mac:

```
brew install hugo
```

On Arch Linux, the packaged version is new enough:

```
sudo pacman -S hugo
```

On Debian and Ubuntu, the packaged versions in current stable and LTS releases are too old (Debian 13 has 0.131 and Ubuntu 26.04 has 0.154), so install the package from the Hugo project instead. Use `arm64` in place of `amd64` on ARM machines.

```
curl -LO https://github.com/gohugoio/hugo/releases/download/v0.163.2/hugo_0.163.2_linux-amd64.deb
sudo apt install ./hugo_0.163.2_linux-amd64.deb
```

On AlmaLinux and other Enterprise Linux systems, install the release binary:

```
curl -LO https://github.com/gohugoio/hugo/releases/download/v0.163.2/hugo_0.163.2_linux-amd64.tar.gz
tar -xzf hugo_0.163.2_linux-amd64.tar.gz hugo
sudo install -m 0755 hugo /usr/local/bin/hugo
```

Then run this from the repository root:

```
hugo server
```

Open http://localhost:1313/ to see the site. Hugo rebuilds the pages as you edit. If something else is already using port 1313, pick another one, for example `hugo server --port 1400`.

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
| Distributions: names, websites, parent distribution, and logo versions | `data/distributions.json` |
| Distribution logos, and where each came from | `static/images/distros/` and `LOGOS.md` |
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
5. Tag each talk with its distributions (see "Distributions" below).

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
  "slides": [{ "label": "Slides", "url": "https://..." }],
  "distributions": ["fedora"],
  "speaker_distributions": []
}
```

## Distributions

The Distros page (`/distros/`) lists every distribution that has taken part in the devroom, with its number of talks, the first year it appeared, and links to each year. It's sortable by name, talks and first year. Each year page has a "Distros this year" list beside its coordinators, and each talk that's about a distribution shows that distribution's logo beside its title.

All of it is built from two lists on each talk in `data/years/yYYYY.json`:

- `distributions`: the distributions the talk is about, according to its FOSDEM title or abstract. These get a logo beside the talk.
- `speaker_distributions`: distributions the talk counts for only because a speaker's FOSDEM bio says they work on that project at the time of the talk. These count on the Distros page and in "Distros this year", but don't get a logo beside the talk.

The rules we tag by:

- A distribution counts when it's a main subject of the talk, or the work described is done by or for its project. A passing mention in a list of examples doesn't count.
- Linux distributions and other free operating systems count. Tools and build systems on their own (for example Open Build Service, Yocto, Buildroot, Spack, Homebrew) don't, but a talk about a tool counts for the distribution it's used in when the abstract says so.
- Editions roll up into their project (Silverblue and CoreOS go to Fedora, CentOS Stream to CentOS, Kubuntu to Ubuntu). Separate communities stay separate (openSUSE and SUSE Linux Enterprise; Mandriva, Mageia and OpenMandriva; RHEL, Fedora and CentOS).
- Working for a company isn't enough for `speaker_distributions` on its own; the bio has to say the speaker works on the distribution itself, unless the talk's content is about it.
- Cancelled talks stay in the schedule with `"cancelled": true` and aren't tagged. They don't count toward the year's `talk_count`, the speaker directory, or the Distros page.

Smaller derivatives also count for the distribution they're based on, through `based_on` in `data/distributions.json` (for example, Zentyal counts for Ubuntu and YunoHost for Debian). Major distributions such as Ubuntu, CentOS and AlmaLinux don't have a `based_on`, so they count only as themselves.

To add a distribution, add an entry to `data/distributions.json` with its `name`, `website`, optional `based_on`, and `logos` (see `LOGOS.md` for how logos are added). The build fails if a talk uses a key that isn't there.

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

See "Known gaps" at the top of this file for what's still missing.

## Photos

See `PHOTO-PERMISSIONS.md` for every photo on the site, who took it, and whether permission has been confirmed.

## License

This repository uses two licenses, one for code and one for content.

- **Code** is under the [GNU General Public License, version 3 or later](LICENSE) (`GPL-3.0-or-later`): the templates in `layouts/`, the styles and script in `assets/`, the workflow in `.github/`, `hugo.toml`, and anything else that's code.
- **Content** is under [Creative Commons Attribution-ShareAlike 4.0 International](LICENSE-CONTENT) (`CC-BY-SA-4.0`): the site's own text, the compiled history in `data/`, the pages in `content/`, and this repository's documentation.

Some things in the repository belong to other people and keep their own terms:

- **Photos** in `static/images/YYYY/` are under the license shown with each one (see `PHOTO-PERMISSIONS.md`).
- **Distribution logos** in `static/images/distros/` belong to their projects (see `LOGOS.md`).
- **Platform icons** in `layouts/partials/icons/` come from [Simple Icons](https://simpleicons.org/) under CC0 1.0, except the website and new-tab icons, which were drawn for this site and are covered by the code license.
- **Devroom descriptions** quoted on each year page come from FOSDEM's schedule and stay under FOSDEM's terms. Schedules, speaker names and links come from the FOSDEM archive, and FOSDEM's recordings are under CC BY 2.0 BE.
