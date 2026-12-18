# Upcoming

- Picking a music folder now warns which playlists the build will skip and which files differ from their song's name only in capitals. The folder check and build report use summary cards and callouts instead of collapsible lists. ([#14](https://github.com/CodyCBakerPhD/my-music-app/pull/14))
- Tagged SPECIALZ as Anime so that it joins the Anime playlist. ([#13](https://github.com/CodyCBakerPhD/my-music-app/pull/13))
- Tagged the Mukanjyo, Torches, and Odd Future covers as Workout and added them to the end of the Workout playlist. ([#12](https://github.com/CodyCBakerPhD/my-music-app/pull/12))
- Added the Vinland Saga songs (Mukanjyo, Torches, and covers of both) and two My Hero Academia covers of Odd Future. ([#11](https://github.com/CodyCBakerPhD/my-music-app/pull/11))
- Stopped `chromatic-publish.yml` from checking out the commit it uploads, which may come from a fork while the Chromatic tokens are in reach, and pinned the Chromatic builds' runner image so that an image bump does not shift snapshot pixels. ([#10](https://github.com/CodyCBakerPhD/my-music-app/pull/10))
- Disabled Dependabot rebases, which force-push and so fail on protected branches. ([#8](https://github.com/CodyCBakerPhD/my-music-app/pull/8))

# v1.0.0

- Initial release: a static page on GitHub Pages to browse songs and generated playlists, download any playlist as `.m3u`, and build a VLC-ready folder in the browser.
