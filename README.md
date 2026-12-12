# ruTorrent Material Design 2 — GitHub Dark

A ruTorrent 5 theme: the MaterialDesign theme recoloured with GitHub's Dark Mode palette ([Primer](https://primer.style/) `dark` colours).

![GitHub Dark theme for ruTorrent](screenshots/github-dark.png)

## What it looks like

| Part | GitHub Dark colour |
| --- | --- |
| Page and tables | `#0d1117` canvas, `#11161d` zebra stripe |
| Toolbar, status bar, panel and column headers, dialogs | `#151b23` |
| Borders | `#3d444d` |
| Text / headings / secondary text | `#c9d1d9` / `#f0f6fc` / `#9198a1` |
| Selected row and label, links, download speed | `#4493f8` on a blue tint |
| Buttons and finished progress bars | `#238636` |
| Seeding, upload speed | `#3fb950` |
| Active details tab | `#f78166` underline |
| Sidebar counts | rounded grey pills |

Progress bars go from amber (`#9e6a03`) to green as a torrent completes. The disk meter goes from green to red (`#da3633`) as the disk fills up. The chunks map uses GitHub's contribution-graph greens.

All colours are defined once as `--gh-*` CSS variables at the top of `style.css`, so you can tweak the palette in one place.

## Requirements

ruTorrent 5.x (built from the MaterialDesign theme that ships with ruTorrent v5.3.28). It will not work on ruTorrent 3.x/4.x.

## Install

Clone it into ruTorrent's themes folder as its own theme, named `Material Design 2`. The bundled MaterialDesign theme is left untouched.

```sh
cd /path/to/rutorrent/plugins/theme/themes
git clone https://github.com/WelFedTed/ruTorrent-MaterialDesign-2.git "Material Design 2"
```

Then pick **Material Design 2** in ruTorrent under Settings → User Interface → Theme, and reload the page (Ctrl+F5 to skip the cache).

The folder must be named exactly `Material Design 2`, because the theme's CSS loads two of its images from that path. To update later, run `git pull` inside that folder.

## Credits

- Original MaterialDesign theme by Phlo ([phlooo/ruTorrent-MaterialDesign](https://github.com/phlooo/ruTorrent-MaterialDesign)), based on "Oblivion" by LesBleus, as updated for ruTorrent 5 in the [ruTorrent](https://github.com/Novik/ruTorrent) repository.
- Icons from the [small-n-flat](https://github.com/paomedia/small-n-flat) pack by paomedia.
- Colours from GitHub's [Primer primitives](https://github.com/primer/primitives).
