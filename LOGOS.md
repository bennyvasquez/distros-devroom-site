# Logos

The Distros page and the year pages show each distribution's logo next to its name, to identify the project. Logos belong to their projects. Showing them doesn't mean any project endorses this site.

Each logo is stored in `static/images/distros/<key>/<year>.svg` (or `.png` where no SVG exists), where the year is when that version of the logo came into use. `data/distributions.json` lists each distribution's logo versions, and each page picks the version that was in use that year. For a year before a project's oldest known logo, it uses the oldest one.

Every SVG was cleaned before it was added: editor data, metadata, scripts and external references were removed, and the drawing was cropped to the artwork. Where a source file was a sheet of several variants (Guix 2016 and Pardus 2010), it was cropped to the main logo, and the AlmaLinux file is pointed at the version with the dark wordmark. These are technical changes, not redesigns, but the files in this repository are still adaptations of the originals: each one stays under its original license (for example, CC BY-SA logos remain CC BY-SA, with the credits below), and none of them are covered by this repository's own license.

## What's shown and where it came from

"Terms" links to the license or trademark guidelines we checked. Where they were unclear, we decided to show the logo anyway, because the site only uses it to identify the project. If you represent a project and want its logo changed or removed, please open an issue on this repository.

| Distribution | Logo versions (year in use from) | Source | Terms | Credit or condition |
| --- | --- | --- | --- | --- |
| AlmaLinux OS | 2021 | [2021](https://almalinux.org/branding/Almalinux-logo-v2.svg) | [Allowed](https://almalinux.org/p/the-almalinux-os-trademark-usage-policy) |  |
| Alpine Linux | 2010, 2014 | [2010](https://web.archive.org/web/20140703235344id_/http://alpinelinux.org/sites/all/themes/alpinelinux/logo.png), [2014](https://alpinelinux.org/alpinelinux-logo.svg) | [Unclear](https://alpinelinux.org/about/) |  |
| ALT Linux | 2010 | [2010](https://web.archive.org/web/20120814052423id_/http://www.altlinux.org/images/c/c5/Logo_alt_company.png) | [Unclear](https://web.archive.org/web/20120309074032/http://www.altlinux.org/%D0%9B%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF%D1%8B) |  |
| Apertis | 2020 | [2020](https://gitlab.apertis.org/docs/apertis-website/-/raw/master/static/images/apertis_logo.svg) | [Unclear](https://gitlab.apertis.org/docs/apertis-website) | If the repo licence is taken to cover the logo: Apertis, CC BY-SA 4.0 |
| Arch Linux | 2010 | [2010](https://archlinux.org/static/logos/archlinux-logo-dark-scalable.svg) | [Allowed](https://terms.archlinux.org/docs/trademark-policy/) |  |
| Caixa Mágica | 2010 | [2010](https://commons.wikimedia.org/wiki/File:CMS_linux_logo.png) | [Unclear](https://commons.wikimedia.org/wiki/File:CMS_linux_logo.png) |  |
| CentOS | 2010, 2021 | [2010](https://wiki.centos.org/attachments/ArtWork(2f)Brand(2f)Logo/centos-logo-light.svg), [2021](https://gitlab.com/CentOS/artwork/centos-brand/-/raw/main/Sources/centos-logo.svg) | [Allowed](https://www.centos.org/legal/trademarks/) | CC BY-SA 4.0. |
| Chakra Linux | 2010 | [2010](https://web.archive.org/web/20100613034556id_/http://chakra-project.org/img/chakra-flat.svg) | [Unclear](https://commons.wikimedia.org/wiki/File:Chakra-flat.svg) | The Chakra Team (if following the Commons GPL tag) |
| Chimera Linux | 2022 | [2022](https://github.com/chimera-linux/chimera-artwork/blob/master/chimera-logo.svg) | [Allowed](https://github.com/chimera-linux/chimera-artwork/blob/master/README.md) | Designed by @cura_chan (CC BY-SA 4.0). |
| CoreOS Container Linux | 2015 | [2015](https://web.archive.org/web/20160417010345id_/https://coreos.com/assets/images/brand/coreos-wordmark-horiz-color.svg) | [No terms found](https://web.archive.org/web/20160714115706/https://coreos.com/press/) |  |
| Debian | 2010 | [2010](https://www.debian.org/logos/openlogo.svg) | [Allowed](https://www.debian.org/logos/) | Debian Open Use Logo, LGPLv3+ or CC BY-SA 3.0. |
| Eclipse Oniro | 2021 | [2021](https://oniroproject.org/images/logo.svg) | [Unclear](https://www.eclipse.org/legal/logo-guidelines/) | Oniro is a trademark of Eclipse Foundation AISBL. |
| Endless OS | 2021 | [2021](https://raw.githubusercontent.com/endlessm/eos-theme/master/logos/endlessos-text.svg) | [Unclear](https://community.endlessos.com/t/get-involved-visual-resources/6097) |  |
| Fedora | 2010, 2021 | [2010](https://upload.wikimedia.org/wikipedia/commons/0/09/Fedora_logo_and_wordmark.svg), [2021](https://gitlab.com/fedora/design/team/logos/fedora-project-logos/-/raw/main/brand-book-assets/logo-svgs/fedora_default-horizontal.svg) | [Unclear](https://docs.fedoraproject.org/en-US/legal/trademarks/) |  |
| Flatcar Container Linux | 2018, 2021 | [2018](https://web.archive.org/web/20180713103443id_/https://www.flatcar-linux.org/media/brand-logo.svg), [2021](https://www.flatcar.org/media/brand-logo.svg) | [Allowed](https://lfprojects.org/policies/trademark-policy/) |  |
| Gentoo | 2010 | [2010](https://www.gentoo.org/assets/img/logo/gentoo-horizontal.svg) | [Allowed](https://www.gentoo.org/inside-gentoo/foundation/name-logo-guidelines.html) | CC BY-SA. |
| GNU Guix | 2013, 2016 | [2013](https://codeberg.org/guix/artwork/raw/branch/master/logo/superseded-guix.svg), [2016](https://codeberg.org/guix/artwork/raw/branch/master/logo/Guix.svg) | [Allowed](https://guix.gnu.org/en/graphics/) | CC BY-SA 4.0. |
| Hadron | 2026 | [2026](https://raw.githubusercontent.com/kairos-io/hadron/21fb1c621d5c8ca8dd0dc7c649b9783fc30dc5fa/docs/static/images/hadron-logo.svg) | [Unclear](https://github.com/kairos-io/hadron) |  |
| Haiku | 2010 | [2010](https://github.com/haiku/haiku/blob/master/data/artwork/HAIKU%20logo%20-%20black.svg) | [Unclear](https://www.haiku-inc.org/trademarks/allowed_usage) |  |
| Illumian | None shown | No logo found | No terms found |  |
| Kairos | 2023 | [2023](https://raw.githubusercontent.com/cncf/artwork/main/projects/kairos/icon/color/kairos-icon-color.svg) | [Allowed](https://github.com/cncf/artwork/blob/main/LICENSE.md) |  |
| Maemo | 2010 | [2010](https://commons.wikimedia.org/wiki/File:Maemo_logo_color.svg) | [Unclear](https://web.archive.org/web/20260307204908/http://wiki.maemo.org/Task:Maemo_brand) |  |
| Mageia | 2010, 2013 | [2010](https://www.mageia.org/g/media/logo/mageia-2011.svg), [2013](https://www.mageia.org/g/media/logo/mageia-2013.svg) | [Allowed](https://wiki.mageia.org/en/Logo_and_trademark_policy) |  |
| Mandriva Linux | 2010 | [2010](https://commons.wikimedia.org/wiki/File:Logo_Mandriva.svg) | [Unclear](https://wiki.openmandriva.org/en/policies/official-naming-policy) |  |
| Mer | 2013 | [2013](https://web.archive.org/web/20240308004531id_/https://wiki.merproject.org/w/images/a/a7/Mer-Logo-purple.svg) | [No terms found](https://web.archive.org/web/20240308001538/https://wiki.merproject.org/wiki/Artwork) |  |
| NethServer | 2016 | [2016](https://raw.githubusercontent.com/NethServer/nethserver-cockpit/master/ui/public/assets/logo.svg) | [Allowed](https://community.nethserver.org/t/what-font-did-you-use-for-the-nethserver-logo/1027) |  |
| NixOS | 2010, 2017, 2025 | [2010](https://raw.githubusercontent.com/NixOS/nixos-homepage/d5af1e3971822b8a3ec19689a17464558baf7244/logo/nixos.svg), [2017](https://raw.githubusercontent.com/NixOS/nixos-artwork/56b7a57880/logo/nixos.svg), [2025](https://brand.nixos.org/logos/nixos-logo-default-gradient-black-regular-horizontal-recommended.svg) | [Allowed](https://github.com/NixOS/nixos-artwork/blob/master/logo/README.md) | CC BY 4.0. |
| openEuler | 2020 | [2020](https://www.openeuler.org/img/other/brand/horizontal-left.svg) | [Allowed](https://www.openatom.cn/brand-guide) |  |
| OpenHarmony | 2021, 2022 | [2021](https://upload.wikimedia.org/wikipedia/commons/7/70/OpenHarmony_logo.svg), [2022](https://upload.wikimedia.org/wikipedia/commons/e/e5/OpenHarmony_Logo_by_OpenAtom.svg) | Unclear |  |
| OpenMandriva | 2013 | [2013](https://wiki.openmandriva.org/logo/openmandriva-logo-blu.svg) | [Unclear](https://wiki.openmandriva.org/en/policies/official-naming-policy) |  |
| openSUSE | 2010 | [2010](https://raw.githubusercontent.com/openSUSE/artwork/master/logos/official/logo-color.svg) | [Allowed](https://github.com/openSUSE/artwork) | CC BY-SA 3.0. |
| Pardus | 2010 | [2010](https://web.archive.org/web/20101229155301id_/http://www.pardus.org.tr/media/dosya/pardus-tescil.svg) | [Unclear](https://web.archive.org/web/20101229155301/http://www.pardus.org.tr/eng/press/) |  |
| ParticleOS | None shown | No logo found | No terms found |  |
| rde | 2025 | [2025](https://images.opencollective.com/rde/logo/512.png) | [Unclear](https://trop.in/rde) |  |
| Red Hat Enterprise Linux | None shown | Not shown | [Requires permission](https://www.redhat.com/en/about/trademark-guidelines-and-policies) |  |
| Rhino Linux | 2025 | [2025](https://raw.githubusercontent.com/rhino-linux/branding/main/logo.svg) | [No terms found](https://github.com/rhino-linux/branding) |  |
| Rocky Linux | None shown | Not shown | [Requires permission](https://rockylinux.org/legal/trademarks) |  |
| SUSE Linux Enterprise | 2020 | [2020](https://www.suse.com/contentassets/0930538af48946f1b5d336ea20d7523d/suse-white-logo-green.svg) | [Requires permission](https://www.suse.com/company/legal/terms-of-use/) |  |
| Tanglu | 2014 | [2014](https://raw.githubusercontent.com/tanglu-org/tanglu-wiki/master/files/images/Tanglu-logo-big-vectors.svg) | [Unclear](https://github.com/tanglu-org/tanglu-wiki/blob/master/Logo-Proposals.md) |  |
| Ubuntu | 2010, 2022 | [2010](https://upload.wikimedia.org/wikipedia/commons/3/3a/Logo-ubuntu_no%28r%29-black_orange-hex.svg), [2022](https://assets.ubuntu.com/v1/ff6a9a38-ubuntu-logo-2022.svg) | [Unclear](https://canonical.com/legal/intellectual-property-policy) |  |
| Univention Corporate Server | 2012 | [2012](https://raw.githubusercontent.com/univention/univention-corporate-server/3.1/management/univention-directory-manager-modules/modules/univention/admin/handlers/settings/univention_logo.svg) | [Unclear](https://www.univention.com/about-us/press-downloads/) | Courtesy of Univention GmbH. |
| Vanilla OS | 2025 | [2025](https://raw.githubusercontent.com/Vanilla-OS/website/v2/public/assets/images/brand/vanillaos-logo.svg) | [Allowed](https://github.com/Vanilla-OS/assets) | Vanilla OS logo by Marco Montini (@Marckniack), CC BY-SA 4.0. |
| YunoHost | 2014 | [2014](https://raw.githubusercontent.com/YunoHost/yunohost-artwork/main/logos/svg/yunohost-logo_black.svg) | [Allowed](https://doc.yunohost.org/admin/what_is_yunohost/) | YunoHost logo by ToZz, CC BY-SA 4.0. |
| Zentyal | 2011 | [2011](https://web.archive.org/web/20210109053510id_/https://zentyal.com/wp-content/themes/storefront-zentyal-child/assets/images/zentyal-logo.svg) | [Unclear](https://academy.zentyal.com/en/copyright.html) |  |

## Not shown

- **Red Hat Enterprise Linux:** Red Hat's trademark guidelines say they "do not give you any permission to use a Red Hat Logo" and that using one requires "a separate, express written agreement with Red Hat". The name is shown without a logo. Tracked in [#1](https://github.com/bennyvasquez/distros-devroom-site/issues/1).
- **Rocky Linux:** the Rocky Enterprise Software Foundation's trademark guidelines say "you may not use any of the Foundation Marks unless you have written approval from the Foundation". The name is shown without a logo. Tracked in [#2](https://github.com/bennyvasquez/distros-devroom-site/issues/2).
- **Illumian and ParticleOS:** we couldn't find a logo for either project.

## Adding or changing a logo

1. Put the file in `static/images/distros/<key>/<year>.svg`, where the year is when that version came into use.
2. Clean it: remove editor metadata, scripts and anything that loads from another site, and crop it to the artwork.
3. Add `{ "from_year": <year>, "file": "images/distros/<key>/<year>.svg" }` to that distribution's `logos` list in `data/distributions.json`.
4. Add or update its row in the table above, with the source and the terms you checked.
