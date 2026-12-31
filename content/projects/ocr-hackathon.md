---
title: OCR Hackathon
summary: >-
  A Flask web app that runs OCR on patient requisition forms, lets you correct the output,
  and stores the result. Upload, wait about five seconds, fix what the model got wrong.
stack:
  - Python
  - Flask
  - Firebase
  - Heroku
tags:
  - ocr
  - computer-vision
  - hackathon
repository_url: https://github.com/AneeshBose/OCRHackathon
published_at: 2026-12-28
draft: false
---

A hackathon I won for the unglamorous problem of getting paper forms into a database. Upload
a patient requisition form (PDF, JPG, JPEG, PNG or TIFF), and within about five seconds you
land on the processed form, where you can fix any discrepancies before submitting. Because
OCR is confident, and humans are the final eval.

- **Two forms.** Form 1 handles the requisition form; Form 2 handles the "Information
  Needed" page.
- **Review, then submit.** Edit the extracted fields, confirm, and export the response as
  JSON if you want it.
- **Search.** Look up a patient by Patient ID or MRN, or preview a form by its order number.
- **Under the hood.** A custom PixelWave OCR model alongside the Microsoft Computer Vision
  Read API, behind a Flask backend, with Firebase for storage and Heroku for hosting.
