# Audio and avatar baseline, 7 December 2026

Source: [master prompt, section L](https://docs.google.com/document/d/1fIXTchxotgDulnTdY_PzoIIt1YAlMmFZtULEB-Of_lA/edit). Exam audio for changed Level 9 content requires explicit approval before generation. No audio was generated or removed during this audit.

Repository baseline: `d7fb55f3fabfc85b62d57671dce68eb2a424b8d0`, with concurrent uncommitted changes in the shared worktree. Results describe the checked worktree, not a release certification.

## Verified checks

| Check | Result and scope |
| --- | --- |
| `node scripts/audio-audit.cjs` | Zero errors, warnings, missing readings or missing audio among registered, non-context-only entries. It reports 22 context-only entries and 8,213 unreferenced MP3s. Unreferenced does not mean safe to delete. |
| `node scripts/audio-course-coverage.cjs` | 960 distinct extracted Japanese texts have a resolvable reading. This tests readings in its enumerated banks, models and passages; it does not prove each UI surface plays an asset or that pronunciation sounds correct. |
| `node scripts/recall-audio-audit.cjs` | 475 eligible course cards; 435 checked text/context rows available; zero missing or uninspected possible Japanese answer candidates in this audit. Includes the reported します import fixture, not arbitrary future Passport imports. Orthography answers are intentionally hidden before feedback. |
| `node --test tests/audio.test.cjs tests/audio-course.test.cjs tests/watashi-audio-dictionary.test.cjs tests/avatar-progress.test.cjs` | 42 tests passed. These include one play call per intentional 私/わたし tap in a handler simulation; they do not prove the recording's audible contents. |
| Live HTTP HEAD | Homepage and the existing わたし A clip `assets/audio/ja/words/c19a42700a24b7ed-A-081cd9d32a40d5d0.mp3` and します A clip `assets/audio/ja/sentences/8e2d462a693f8721-A-27f222afe66a05ee.mp3` returned 200; both clips returned `audio/mp3`. This is a link check, not an audible playback test or proof of the deployed app's state. |

The registered audio manifest, safe-path validation and shared playback service are in `assets/audio/ja/manifest.js` and `audio/playback.js`. The existing player supports two dialogue roles, cancellation and a gesture-unlocked media element. The UI has central speaker and avatar overlay functions; their existence does not establish full immersion or mobile non-obstruction across every screen.

## Reproducible inventory

`node scripts/audio-audit.cjs --inventory <output.json>` additionally writes a schema-versioned item inventory without changing the normal stdout audit. It lists each registered entry's display text, reading and status, level/lesson and known source IDs, manifest assets with voice, path, file existence, hash freshness and review metadata, plus the paths actually selected by the central resolver for lead roles A and B. Dialogue rows include their ordered sentence IDs and roles. The resolver can choose A for ordinary individual items even when B is requested; the manifest asset list exposes both independently. `reviewed` is the recorded approval flag, and `individuallyListened` is separate; neither is a new human listening judgment.

The export contained 1,689 entries including 14 dialogues. Twenty-two entries do not resolve for lead A; these are the context-only entries reported above. All A-resolved paths existed locally. The export only inventories registered entries and their references, so it cannot identify unregistered text or claim that each registered item is currently reachable. It does not derive source IDs absent from content metadata.

The course coverage script runs the actual Level 4, Level 5 and advanced question-bank functions in a seeded VM, then extracts Japanese prompts, answers, choices, completed blanks, models, applications, exercises and readings in its code-defined scope. One seeded run is not an exhaustive enumeration of randomized exam variants, and its reading lookup does not test playback or include every personal import, future content or all music/UI paths. The separate Recall audit enumerates possible Japanese candidates from its maximal course pool and adds the one reported import fixture; arbitrary user-imported text remains unbounded.

## Open evidence and work

- An item-level appwide inventory with reading, exact text, voice, asset path, first source, reference and content/quality status remains needed across all actually used surfaces, particularly Anime & Music, dynamic questions, new content and personalized imports. Existing scripts have narrower scopes than this requirement.
- Een mobiele Level 13-steekproef vond beschikbare dialoogopnamen achter een ontbrekende speaker. De gewone speaker verwachtte tekst, terwijl de dialoogrenderer alleen een ID doorgaf. De renderer geeft nu de geregistreerde tekst mee en behoudt de twee bestaande stemrollen. Het gesprek speelt binnen de les zonder enkelvoudige avatar-popover. Verder blijven een brede luisterbeoordeling, mobiele overlaycontrole per scherm en controles uit `docs/audio-watashi-2026-11-10.md` van toepassing.
- The recorded manifest review flag is not itself a fresh listening assessment. Check the existing backlog and correction log against actual deployed assets before deciding individual repairs. Do not infer missing recordings from the count of context-only entries.
- Level 9 examination audio must wait for the requested content review and explicit approval. Other proven missing or defective items can be handled independently through the existing pipeline, subject to actual access and credits. No assertion about access or credits was made in this read-only audit.
- The A/B dialogue and avatar APIs exist; coverage of the master prompt's natural character voice, lesson-context integration, alternative valid B-module answers and non-obstruction still needs targeted verification. Preserve progress, profile and audio settings.
