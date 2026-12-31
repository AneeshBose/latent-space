---
title: AI Sports Commentary
summary: >-
  Live or post-game commentary for sports footage, from a video transformer and two
  open-source LLMs. It streams token by token and follows the video: it talks while the
  video plays and goes quiet when you pause.
stack:
  - Python
  - OpenCV
  - TimeSformer
  - Gemma
  - Llama
  - Ollama
tags:
  - multimodal
  - video
  - llm
  - streaming
repository_url: https://github.com/AneeshBose/ai-sports-commentary
published_at: 2026-12-31
draft: false
---

A commentator that actually watches the game. Feed it sports footage and it generates live
or post-game commentary, streamed **token by token**. In the web dashboard it follows the
video: it's produced while the video plays and stops when you pause. A pause button for the
pundit, which real broadcasts never shipped.

It's a four-stage pipeline:

- **Moment detection (OpenCV).** Frame-difference motion energy, ignoring camera cuts,
  picks the most active moments and sets an excitement level from 1 to 5.
- **Action recognition.** **TimeSformer**
  (`facebook/timesformer-base-finetuned-k400`) labels each clip with Kinetics-400 actions.
- **LLM #1, vision.** `gemma3:12b` by default, served via Ollama, describes the key-frames.
  The dominant frame colour is measured from pixels and passed in, so a blue turf is not
  mistaken for grass. Trust the pixels over the prior.
- **LLM #2, text.** `llama3.1:8b` by default, also via Ollama, writes the commentary from
  the scene, the action labels, the excitement level, the game clock and score, and your
  corrections.

