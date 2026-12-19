KOREAN DAILY — EPS-TOPIK TOPIC REVIEW BUILD

FILES
- index.html: app layout and Minah introduction
- style.css: Liquid Glass theme
- app.js: vocabulary, topic categories, flashcards, quiz, saved and learned words
- manifest.json: install metadata
- service-worker.js: app-shell cache (version updated)

TOPIC CATEGORIES
The Verbs and Adjectives; Taste; Season; Date/Time; Weather; Nature; Numbers Sino/Native; Family; Color; Pronoun; Things; Electric Appliances; Occupation; Place; Parts of the body; Direction; Animal; Vegetable; Fruits; Food; Drinks; Religion; School; Personal; Transportation; Sport/Hobby; Demonstrative; Country; Language; Nationality; Adverbs/Adverbials; And More Vocabulary.

STUDY FEATURES
- Topic dropdown includes every requested topic and shows how many words are currently assigned.
- Flashcards hide the meaning until flipped.
- Pronunciation, save-word, learned-word and quick quiz features remain.
- The curated starter list includes topic-specific essential vocabulary.
- The online Koko Korean 5K dataset is still loaded when available, up to 4,500 unique terms.

IMPORTANT ACCURACY NOTE
The online dataset's category labels do not exactly match the user's EPS-TOPIK topics. The app assigns many imported entries to topics using English-meaning keyword rules; uncertain entries go to “And More Vocabulary”. Please treat topic assignment as a study aid, not an official EPS-TOPIK syllabus classification. Some words can have multiple meanings depending on context.

FIRST RUN
Upload all files to the root of the GitHub Pages repository, replacing the old versions. Open the site online once so the service worker and vocabulary can update. The online dataset needs internet on first download; the app caches data in the browser after a successful load.

DATA SOURCE
Koko Korean 5K multilingual vocabulary dataset: https://huggingface.co/datasets/jaylee8864/korean-vocabulary-5000 (CC BY 4.0).
