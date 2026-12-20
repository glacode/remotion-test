# Learning Log

This document tracks concepts learned, animations built, and ideas for future experiments.

## Goals

- Learn Remotion fundamentals by building small, focused animations.
- Practice clean React + TypeScript patterns in a real project.
- Keep a portfolio-ready record of progress and concepts demonstrated.
- Render and publish video previews through GitHub Actions (Ubuntu 24.04) later.

## Roadmap

### 1. Fundamentals

- [x] Registering a root and compositions (`registerRoot`, `<Composition>`)
- [x] Frames, FPS, duration, width, and height
- [x] Reading the current frame with `useCurrentFrame()`
- [x] Reading video config with `useVideoConfig()`
- [x] Mapping values with `interpolate()` and clamping at boundaries
- [x] Creating spring motion with `spring()`
- [x] Full-frame layout with `<AbsoluteFill>`
- [x] Basic looping motion with `Math.sin`

### 2. Props and data

- [ ] Passing typed props to compositions
- [ ] Validating props with a schema (`zod`)
- [ ] Dynamic duration/dimensions with `calculateMetadata`
- [ ] Exposing props in Remotion Studio

### 3. Sequencing and transitions

- [ ] Delaying elements with `<Sequence>`
- [ ] Building scenes with `<Series>`
- [ ] Transitions between scenes
- [ ] Coordinating timing between multiple elements

### 4. Media

- [ ] Loading images and fonts
- [ ] Loading local assets with `staticFile()`
- [ ] Adding audio and syncing animation to it
- [ ] Embedding video clips

### 5. Advanced visuals

- [ ] SVG path and shape animation
- [ ] Data visualization / charts
- [ ] 3D or Three.js integration
- [ ] Captions and text effects

### 6. Production

- [ ] GitHub Actions CI (`npm run lint`)
- [ ] Manual GitHub Actions render workflow on Ubuntu 24.04
- [ ] Exporting MP4/GIF previews for this README
- [ ] Codec and quality settings

## Backlog

### GitHub Actions rendering

- [ ] Add a manual `workflow_dispatch` render workflow running on `ubuntu-24.04`.
- [ ] Render `HelloWorld` to GIF with `npx remotion render HelloWorld out/HelloWorld.gif --codec=gif` and upload it as a workflow artifact.
- [ ] Download the GIF, commit it as `docs/demo.gif`, and embed it in the README.
- [ ] Optional: render an MP4 and publish it as a GitHub Release asset.

### Short-video pipeline for LinkedIn

- [ ] Reuse the GitHub Actions render workflow as a pipeline for producing short videos to accompany LinkedIn posts.
- [ ] Add short-video compositions (e.g. vertical and square formats) with documented render presets.
- [ ] Decide delivery for each video: workflow artifact download or GitHub Release asset.

## Build log

### 1. HelloWorld — starter animation

**Composition:** `HelloWorld` (`src/compositions/HelloWorld.tsx`)  
**Format:** 1280×720, 30 FPS, 120 frames (4 seconds)

**What it does**

- Dark gradient background.
- "Hello Remotion" title springs up, scales in, and fades in.
- Subtitle fades in after the title.
- A glowing circle glides horizontally, bounces vertically, and pulses in scale.

**Concepts practiced**

- Every rendered frame is a pure function of `useCurrentFrame()`.
- `spring()` returns a 0→1 value driven by `fps`; it can drive multiple properties (translate Y and scale).
- `interpolate()` with `extrapolateLeft` / `extrapolateRight: "clamp"` keeps fades within valid ranges.
- Sine functions provide smooth, repeatable looping motion for the circle.
- Composition timing is registered centrally in `Root.tsx`.

**Ideas to try next**

- Tune the spring config (damping, stiffness, mass) and add a toggle to compare presets.
- Extract reusable animation helpers once a second composition needs them.
