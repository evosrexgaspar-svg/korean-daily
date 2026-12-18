KOREAN DAILY — 4,500 VOCABULARY BUILD

WHAT THIS VERSION DOES
- Loads 4,500 unique Korean vocabulary entries from the Koko Korean 5K dataset.
- Includes Hangul, Revised Romanization, English meaning, example sentence, level, and category.
- Search and filter by Beginner / Intermediate / Advanced and category.
- Word of the day, browser pronunciation, quiz, saved words, and learned-word tracking.
- Caches the downloaded vocabulary in IndexedDB so it remains available after the first successful download in the same browser.

IMPORTANT TRANSLATION NOTE
The source dataset includes English and nine other languages, but NOT Tagalog/Filipino. This build leaves Tagalog translations out rather than inventing translations. We can add a reviewed Filipino translation file as a later step.

FIRST RUN
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Use Live Server to open index.html (or another local HTTP server).
4. Keep internet connected on the first launch. The app downloads the dataset and saves it in your browser.
5. After it loads, the app can read the cached vocabulary offline in that same browser. The first dataset download requires internet.

If the dataset fails to load, check internet and click “Update vocabulary”.

SOURCE / ATTRIBUTION
Koko Korean 5K — Multilingual Vocabulary Dataset
Author: Koko AI
Dataset: https://huggingface.co/datasets/jaylee8864/korean-vocabulary-5000
License: Creative Commons Attribution 4.0 (CC BY 4.0)
The upstream dataset describes 5,000 curated Korean vocabulary entries. This app uses up to 4,500 unique Korean terms.

The app's service worker caches the app shell. The vocabulary itself is cached in IndexedDB after the first successful download.

FLASHCARD FLIP FEATURE
Vocabulary cards now show only Hangul, level, and category on the front. Tap/click a card (or focus it and press Enter/Space) to reveal romanization, English meaning, context, and example sentence. Tap again to hide the answer.
