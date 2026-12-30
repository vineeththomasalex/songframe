# Songframe

[Open the studio](https://vineeththomasalex.github.io/songframe/)

Turn a local MP3 or WAV into a 720p animated music video. The browser draws the
scenes, plays the music and records the result. No AI, account, API key, upload
service or bundled recordings are involved.

![Songframe showing Night Train, the waveform and theme picker](screenshot.png)

## Make a video

1. Press Play to hear **Last Light**, a 48-second instrumental synthesized by the
   app, or drop in a song you have permission to use.
2. Audition the 20 **Scenic**, **Space** and **Abstract** themes. Switching
   themes keeps the playhead in place. **New variation** redraws the current
   world. **Reactivity** sets how strongly it moves with the track.
3. Optionally open **Lyrics**. Import a timed `.lrc` file or paste plain text,
   play the song and mark each line when it starts. Choose **Apply lyrics** to
   include the text in preview and export.
4. Choose **Export video**, select a supported format, then **Start export**.
   Leave the tab visible for the duration of the song. Click **Download** when
   the recording finishes. The preview volume and mute controls never change
   the exported soundtrack.

Click or drag the waveform to seek. Outside a control, Space plays or pauses
and the left and right arrow keys skip five seconds. Reloading the page clears
the session; download your video before leaving.

## How it works

Web Audio decodes the file. A local analysis pass samples loudness, bass,
treble and attacks every 20 ms, estimates tempo, and finds points for camera
cuts. A seed derived from the audio controls scenery and the initial theme.
Canvas renderers read the score at a given time, so scrubbing doesn't require
replaying the animation from the beginning.

The recorder combines the canvas with a separate audio stream. MP4 and WebM
availability depends on the browser's MediaRecorder codecs. Frame rate and the
maximum practical track length depend on device speed and available memory.
This is a real-time recorder, not a frame-accurate offline encoder.

## Development

Use Node.js 24 or later. `npm ci` restores the project. `npm run dev` opens the
development server at `http://127.0.0.1:5196/songframe/`.

```sh
npm test
npm run lint
npm run build
npm run test:e2e
```

The browser suite uses the production build and Edge on Windows, or Playwright
Chromium elsewhere. Set `SONGFRAME_BROWSER` to choose another installed channel.
Use `npx playwright install chromium` if the bundled browser isn't installed.

`npm run deploy` publishes only `dist` to the `gh-pages` branch of
`vineeththomasalex/songframe`. Use it only for an approved public release.
