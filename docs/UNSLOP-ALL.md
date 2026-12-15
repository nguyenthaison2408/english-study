# Site-wide unslop pass — 15/12/2026

Based on unslop by Damir Sokolovsky (@heydamir), CC BY 4.0: https://github.com/heydamir/unslop/tree/main/skills/unslop. Credit retained for adapted guidance.

## Scope

The user clarified that the whole website is in scope. Apply the existing direction without a new approval: TOEIC Listening & Reading for Vietnamese learners; studious, clear, approachable; paper, audio and answer choices; existing TOEIC desk art and actual learning content; Part labels as the signature.

## Audit and nine passes

1. Spacing: normalize panels and controls across public, learner, exam and admin layouts. Responsive admin shell and table overflow.
2. Color: dark mode lacked coverage in admin; purple auth gradients and colored panels competed. Neutral surfaces, a single THS accent and separate semantic correct/wrong/warning/online states.
3. Icons: all react-icons/fa imports now use a Lucide compatibility adapter. Decorative emoji removed from UI chrome. User messages, emoji picker and quick thumbs-up remain functional.
4. Copy: title the page by purpose, sentence case, factual admin stats. No invented data. Explicit simulated-payment warnings retained.
5. Type: 400/500 hierarchy, readable secondary text, tabular stats/timers. Existing THS wordmark retained.
6. Layout: keep sections, content and working controls. Quiet cards, compact sidebar, fluid desktop workspace; responsive exam and admin navigation.
7. Details: labelled admin sign-in fields, password visibility, inline auth errors, keyboard menu and logout, active nav, consistent tables and portals.
8. Visuals: retain the TOEIC illustration and real content, no replacement image generation or cost.
9. Motion: remove card translation, colored shadows and decorative admin animation. Retain meaningful loading, progress and existing short hero motion; reduced-motion support.

## Route coverage

Public: /, /login, /register, /vocab, /listening, /reading, /speaking, /writting.
Learner: /homepage, /vocab2, /course, /vocab-page, /userprofile, /forum, /chatapp, /chatpage.
Exams: /exams, /test-part1/:id through /test-part7/:id, /test-full/:id, /quiz-result/:id.
Payments: /payment-callback, /payment-failed and checkout dialog (QR remains white and simulation warning remains explicit).
Legacy practice: /toeic-prep retained. /toeic/part1 through /toeic/part7, /test-full, /part1/detail/:id through /part7/detail/:id and /fulltest/detail/:id continue redirecting to the real exam library with the relevant Part selected. Their old component files also use the unified icon bridge.
Admin: /adminlogin, /adminregister, /admin, users, quiz categories/list/create/update for all Parts and full tests, contacts and payment history.

No backend changes or production privilege changes. Admin UI is verified with an isolated local fixture account.
