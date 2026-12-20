# Remotion Motion Lab

A hands-on learning portfolio project for building programmatic video with [Remotion](https://www.remotion.dev/), React, and TypeScript.

The goal is to learn frame-based animation by building a collection of small, focused compositions and documenting the concepts behind each one.

> Portfolio project in progress. Rendered video previews will be added once the render workflow is set up.

## Animations

| Composition    | Status     | Concepts                                                                                  | Source                            |
| -------------- | ---------- | ----------------------------------------------------------------------------------------- | --------------------------------- |
| `HelloWorld`   | ✅ Done    | Frames, FPS, `useCurrentFrame`, `useVideoConfig`, `interpolate`, `spring`, `AbsoluteFill` | `src/compositions/HelloWorld.tsx` |
| `SpringLab`    | ⏳ Planned | Props, schema validation, `calculateMetadata`, spring physics                             | —                                 |
| `MultiScene`   | ⏳ Planned | `Sequence`, `Series`, transitions                                                         | —                                 |
| `AudioVisuals` | ⏳ Planned | Audio assets, `staticFile`, audio-driven motion                                           | —                                 |

## Preview locally

Requirements: Node.js `^20.19.0`, `^22.13.0`, or `>=24`.

```console
git clone https://github.com/glacode/remotion-test.git
cd remotion-test
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), choose a composition from the sidebar, and scrub the timeline.

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Remotion Studio for previewing |
| `npm run lint`    | Run ESLint and TypeScript checks     |
| `npm run build`   | Bundle the project                   |
| `npm run upgrade` | Upgrade Remotion packages            |

## Project structure

```text
.
├─ src/
│  ├─ compositions/        # One file per animation
│  │  └─ HelloWorld.tsx
│  ├─ Root.tsx             # Registers all compositions
│  └─ index.ts             # Entry point
├─ public/                 # Static assets for future animations
├─ docs/
│  └─ LEARNING.md          # Roadmap, checklists, and build log
├─ remotion.config.ts
├─ package.json
└─ README.md
```

New animations follow the same pattern: add a file in `src/compositions/`, register it in `src/Root.tsx`, then update the gallery above and [`docs/LEARNING.md`](docs/LEARNING.md). Shared components and helpers will move to `src/components/` and `src/lib/` once they are needed.

## Learning roadmap

- [x] **Fundamentals** — frames, FPS, composition metadata, interpolation, springs
- [ ] **Props and data** — schemas, typed props, dynamic metadata
- [ ] **Sequencing** — multi-scene timelines and transitions
- [ ] **Media** — images, fonts, audio, and video
- [ ] **Advanced visuals** — SVG, 3D, charts, captions
- [ ] **Production** — GitHub Actions rendering, codecs, and preview assets

Detailed notes and build log entries live in [`docs/LEARNING.md`](docs/LEARNING.md).

## Tech stack

- [Remotion](https://www.remotion.dev/) 4.0.550
- React 19 + TypeScript 5.9
- ESLint 10 + Prettier 3.8

Built with Remotion. Remotion is subject to its own [license](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
