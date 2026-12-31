---
title: qwen-humaneval
summary: >-
  Prompt engineering, measured: three prompting strategies for Qwen on HumanEval, scored
  by Pass@1. The simplest prompt won, and the gaps between all three are small.
stack:
  - Python
  - Qwen
  - GGUF
  - llama.cpp
  - Docker Compose
tags:
  - llm
  - evals
  - prompt-engineering
  - code-generation
repository_url: https://github.com/AneeshBose/qwen-humaneval
published_at: 2026-12-29
draft: false
---

Evals first: a prompt isn't better until there's a number under the claim. So I ran **Qwen**
on **HumanEval** with three prompting strategies and scored each by **Pass@1**.

- **Current - 51.22%.** Simple and direct: clear constraints, minimal cognitive load,
  focused on the implementation.
- **Chain of Thought - 50.00%.** Zero-shot step-by-step reasoning: an explicit thinking
  process, structured requirements, and an emphasis on edge cases.
- **Expert - 49.39%.** An expert persona: a professional identity, attention to
  correctness, concise instructions.

**Simplicity wins.** Before you reach for a fancier prompt, check that the plain one isn't
already doing the job.
