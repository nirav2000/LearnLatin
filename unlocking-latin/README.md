# Unlocking Latin v1.1.5

Original adult beginner course inspired by incremental sentence construction, not a reproduction of a published course. Hosted independently at `/LearnLatin/unlocking-latin/`, with its own storage, route, manifest and service-worker scope. No modifications to Sai's learner data.

- 10 chapters, 35 incremental teaching blocks, 119 authored sentence models (some older sentences intentionally recur).
- Two distinct unaided production targets normally unlock the next block; fewer where the bank has fewer distinct models. Short sessions, model repair, varied prompts, held-out new combinations, review at days 1/3/7/14/30.
- Accuracy, independence, seven-day delayed retention and held-out combination evidence are displayed separately. These are practice metrics, not formal proficiency or GCSE certification.
- Classical Latin, optional macrons, curated alternative translations and simple flexible word order. Unrecognised valid alternatives may be flagged unscored.
- Local-first; optional sign-in with existing authorised parent account and separate `adult-latin` Firestore learner. Owner-scoped immutable records. Guest history is not automatically imported. No rules or passwords changed.
- No paid API, and no substitute pronunciation voice: audio plays only if an actual Latin voice is installed. A written pronunciation guide is included.
- JSON export includes all current-profile events.

## Verification

Run `node --test unlocking-latin/engine.test.mjs` from repository root. Live device acceptance and authenticated cloud permissions must still be verified. An SVG app icon and standalone manifest are included; device-specific home-screen icon treatment may vary.

## Future course expansion

Third declension, additional conjugations, irregular verbs, participles, subordinate clauses, authentic reading and GCSE mapping are not yet covered.
## v1.1.0 — Hybrid learning flow

Tap teaching and feedback cards to advance, integrated audio icons, larger teaching notes, layered contextual grammar, and optional word connections. The builder swaps one component at a time using authored practice models and independently demonstrated prior examples, excluding reserved transfer rows. Quick recall and self-marked grammar familiarity never count towards independent mastery. The counter measures distinct independently produced expressions, not theoretical combinations. Focus mode and autoplay default on; dark/light and audio preferences are device-local. Account, history keys, course, independent pass thresholds and spaced review intervals are preserved. Slow/assisted evidence is prioritised at review. Device audio, layout and cloud sync still need live acceptance testing.

## v1.1.2 — Teach before testing

Corrected the two negative-want transfer models to use nōn volō; nōlō remains accepted and is explained when used. All 35 blocks explicitly introduce their required forms, with clearer explanations of inflections. Practice, retrieval and transfer check introduced vocabulary; later block entry teaches missing earlier prerequisites. Feedback and session history display the actual accepted answer with contextual word glosses and optional grammar detail. Historical events and row IDs are unchanged; the counter resolves old model IDs to canonical expressions. The vocabulary audit and simulations are regression checks, not proof of linguistic mastery or full grammar coverage.

## v1.1.3 — Another way and why

Correct feedback shows the exact learner expression first, then at most one curated alternative with a concise rule when available. Negative-want examples can introduce nōlō as an optional discovery (also accepted for I do not want); the canonical curriculum continues to require only taught forms. Other examples explain meaning-preserving word order or implied subjects. Previously completed cards display the same feedback; wrong answers are not crowded with alternatives. No score, storage, or account changes.

## v1.1.4 — Visible sentence-builder choices

The dropdown is replaced by Latin word cards with contextual English glosses and grouped, visible choice chips. Each substitution updates the entire expression, its translation and changed-word highlight, without advancing or scoring the teaching card. Available choices remain existing authored practice expressions or independently demonstrated prior ones; no untaught words or reserved transfer prompts are generated. This is single-component substitution, not arbitrary combinations of all chips.

## v1.1.5 — Adaptive correction

Incorrect answers are aligned to the closest taught accepted model. Recognised single-form mistakes receive an explicit rule, highlighted correction and form contrast; unclear differences receive neutral feedback. Optional guided two-choice checks use taught practice sentences, preferably a different example, and allow at most two attempts. They are logged separately and never count as independent mastery. Completed repairs prevent a redundant generic repair; failed transfer prompts receive one later independent follow-up after other questions or a day. Correct answers and alternative explanations remain unchanged. This is a bounded rule-based diagnosis, not a full Latin parser.
