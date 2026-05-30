# Remotion motion graphics

Self-contained [Remotion](https://www.remotion.dev) project for adding animated
motion graphics (titles, lower-thirds, lyric captions, transitions, …) on top of
your videos. Lives alongside the Python music-video generator but runs
independently.

## Setup

```bash
cd remotion
npm install
```

## Add your video

1. Drop your source file into `public/` — e.g. `public/my-clip.mp4`.
2. In Remotion Studio, select the `MotionGraphicsOverlay` composition and set
   the **backgroundSrc** prop to `my-clip.mp4` (just the filename).
   - Leave it blank/`null` to preview the graphics over an animated gradient.

> Source media in `public/` is git-ignored by default (videos are large).
> Edit `.gitignore` if you want to commit a specific clip.

## Preview live

```bash
npm run dev      # opens Remotion Studio at http://localhost:3000
```

Edit props in the right-hand panel to tweak title, subtitle, and accent color
in real time.

## Render to a file

```bash
# Render the overlay composition to out/video.mp4
npm run render -- MotionGraphicsOverlay out/video.mp4

# Pass custom props (e.g. your video + title) at render time:
npm run render -- MotionGraphicsOverlay out/video.mp4 \
  --props='{"backgroundSrc":"my-clip.mp4","title":"MY SONG","subtitle":"Official Video","accentColor":"#ff5b8c"}'
```

The composition's frame size/length matches the source you target — adjust
`durationInFrames`, `fps`, `width`, `height` in `src/Root.tsx`.

## Project layout

```
remotion/
├── public/                     # your source videos / images / audio
├── src/
│   ├── index.ts                # registerRoot entry
│   ├── Root.tsx                # <Composition> registry + defaults
│   ├── compositions/
│   │   └── MotionGraphicsOverlay.tsx   # background video + graphics layers
│   └── components/
│       ├── AnimatedTitle.tsx   # per-letter springy title reveal
│       ├── LowerThird.tsx      # slide-in caption bar
│       └── AnimatedGradient.tsx# fallback background (no video yet)
└── remotion.config.ts
```

## Adding new graphics

Build a component in `src/components/`, drop it into a `<Sequence>` inside a
composition, and register the composition in `src/Root.tsx`. Tell Claude the
effect you want and it'll wire it up.
