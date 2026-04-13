Place English OCR language data here for fully local OCR:

- File: eng.traineddata
- Path: /ocr/tessdata/eng.traineddata

The OCR feature expects this file to exist and loads it lazily when OCR runs.

Runtime OCR engine files are served from:
- /ocr/tesseract/tesseract-worker.js
- /ocr/tesseract/tesseract-core.wasm
- /ocr/tesseract/tesseract-core-fallback.wasm
