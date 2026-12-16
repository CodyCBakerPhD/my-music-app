# Upcoming

- Tagged the new Vinland Saga and My Hero Academia songs as Workout, and added all but the original Mukanjyo and Torches to the end of the Workout playlist. ([#12](https://github.com/CodyCBakerPhD/my-music-app/pull/12))
- Added the Vinland Saga songs (Mukanjyo, Torches, and covers of both) and two My Hero Academia covers of Odd Future. ([#11](https://github.com/CodyCBakerPhD/my-music-app/pull/11))
- Stopped `chromatic-publish.yml` from checking out the commit it uploads, which may come from a fork while the Chromatic tokens are in reach, and pinned the Chromatic builds' runner image so that an image bump does not shift snapshot pixels. ([#10](https://github.com/CodyCBakerPhD/my-music-app/pull/10))
- Disabled Dependabot rebases, which force-push and so fail on protected branches. ([#8](https://github.com/CodyCBakerPhD/my-music-app/pull/8))

# v1.0.0

- Initial release: a static page on GitHub Pages to browse songs and generated playlists, download any playlist as `.m3u`, and build a VLC-ready folder in the browser.
