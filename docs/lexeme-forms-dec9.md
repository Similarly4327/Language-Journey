# Lexeme/form identity audit — 9 December 2026

The existing catalog has 449 stable vocabulary IDs. Its vocabulary IDs, lesson word references, introducedVocabIds, vocabFirstSeen, ranks, deferred introductions, Passport records and SRS records are preserved. No storage is cleared or historical result rewritten by the dictionary.

`language-journey-content/lexemes.js` supplies a versioned, idempotent redirect map and explicit form records (`id`, `parentLexemeId`, `sourceWordId`, `lemma`, `conjugationClass`, `grammarFeatureIds`, label, explanation and existing curriculum examples). IDs remain addressable; canonicalization is an identity view, rather than a destructive migration. The existing canonical vocabulary ID is retained even when its displayed course word is a polite form.

Verified groups:

| Historical form ID | Existing parent ID | Curriculum meaning |
| --- | --- | --- |
| vocab-よんでください | vocab-よみます | Request to read |
| vocab-きいてください | vocab-ききます | Request to listen |
| vocab-つきました | vocab-つきます | Completed arrival, polite past |

These are explicit lexical decisions, never a suffix or reading heuristic. `vocab-した` (under), `vocab-きって` (stamp), compounds and independent words remain separate. `かいてください` and `うめてください` have no base catalog entry and are deliberately left as their existing identities pending a vetted catalog extension.

Exact source-ID evidence controls whether a form appears as treated. Knowing one member identifies the parent lexeme, but does not introduce its other forms or kanji. The arrival past form is taught before the non-past form; its historical introduction remains valid. Search resolves known forms and historical previews to one parent result. Opening the article preserves the lesson DOM and does not change introduction, mastery, ranks, errors or SRS. The form row uses no audio button, so there is no substitution of a parent audio clip for a form. Existing article audio always matches its displayed course word.

Request grammar reuses `grammar-l11-home-1` only when that rule is known. Its existing explanation expressly teaches recognition of the request, not the general te-form paradigm. Existing examples come from that grammar entry, the listen-audio instruction and the Level 12 arrival text, and show only when their other target vocabulary is known. The past-arrival form currently has no standalone grammar rule in the catalog; no incorrect rule link was invented.

Reference: [Japan Foundation IRODORI grammar](https://www.irodori.jpf.go.jp/assets/data/Grammar_all.pdf); the [official online trial](https://www.irodori-online.jpf.go.jp/trial/) also uses 着きました with reading つきました for completed arrival.

## Verification and limits

`node --test tests/lexeme-forms.test.cjs tests/dictionary.test.cjs tests/content.test.cjs` passes (21 tests): explicit redirects/idempotence, homograph preservation, exact-form gating, parent search, unique rows, past-before-nonpast evidence and unchanged saves are covered alongside existing dictionary/content checks.

The requested six-form 食べる demonstration is not represented by the actual curriculum: it currently teaches たべます, without 食べる, 食べない, 食べた, 食べました or 食べて introductions. These forms, irregular する/来る paradigms and adjective paradigms have not been fabricated or silently unlocked. Adding those requires vetted curriculum introductions and source IDs. No deployment or live verification is claimed by this audit.
