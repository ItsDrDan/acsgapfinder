# ACS Gap Finder

Students in CHEM 3A or CHEM 1A take a 22-question check (11 more if they want), see which topics to practice first, and get a plan that fits their time. Everything is saved on their own device.

- `index.html`: the page. `engine.js`: question picking, labels and the plan.
- `data/`, `qstyle.css`: built files. Do not edit. Run `node tools/build-data.js` after a Final Boss question, a hub video or a game link changes.
- "Print my plan" makes one page (four topics, a box for each step). Inside Canvas it opens in its own tab, with only topic and step ids in the link after the #.
- `tools/map.js`: the approved topic maps. Edit this to change a game, video or section.
- `tools/simulate.js`: accuracy test with made-up students. `tools/check-page.js`: browser test.

Rules
- Labels are "Practice this first", "Check again" and "No gap found yet". Never show a predicted exam score.
- Topic nudges are small relative adjustments. No exam results and no exam wording goes in this folder.
- Games still on hold (`hide` in `games/data/hub.js`) stop the build.
- Test with `?preview=1&mute=1` so nothing reaches Game Stats.
