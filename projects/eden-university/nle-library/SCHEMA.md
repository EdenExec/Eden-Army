# Lesson data shape

Each lesson is written twice:
- **A readable Markdown file:** `nle-library/<track>/<NN-slug>.md`.
- **A JSON file for the training page:** `nle-library/data/<id>.json`.

The JSON is a single object:

```json
{
  "id": "f01",                      // track letter + two-digit order: f (foundation), e (enhanced), b (marketing & BD), l (leadership)
  "track": "foundation",            // foundation | enhanced | bd | leadership
  "order": 1,
  "title": "Search Industry and Search Process",      // NLE's title
  "eden_title": "How search works at Eden",           // Eden's title for the lesson
  "credit": "Adapted from Next Level Exchange training by Greg Doersching",
  "source_files": ["Foundation_Training_Module_1_...pdf"],
  "level": 3,                       // Eden University level 0 to 5
  "chapters": ["0.3", "3.6"],       // arc chapter codes it feeds (see EDEN-STYLE.md)
  "minutes": 25,                    // time to work through the lesson on the page
  "summary": "Two or three sentences: what you'll be able to do after this.",
  "why": "One short paragraph: why this matters on an Eden desk.",
  "sections": [ { "h": "Heading", "body": "Paragraphs. Use \n\n between paragraphs and lines starting '- ' for bullets." } ],
  "frameworks": [ { "name": "L.A.C.E.S.", "steps": ["Listen: ...", "Acknowledge: ..."] } ],
  "scripts": [ { "situation": "Gatekeeper asks who you are", "line": "Words the recruiter says." } ],
  "eden_take": ["Where Eden does it differently or goes further, one bullet each."],
  "pitfalls": ["Common mistakes, one bullet each."],
  "drill": { "title": "Short name", "steps": ["Step one", "Step two"], "proof": "What the recruiter writes or shows to prove they did it" },
  "quiz": [ { "q": "Question", "options": ["A", "B", "C", "D"], "answer": 2, "why": "One-line explanation" } ],
  "cards": [ { "q": "Flashcard front", "a": "Flashcard back" } ],
  "roleplay": { "role": "client | candidate | gatekeeper | reference | counteroffer boss", "setup": "Scenario the recruiter is dropped into", "persona": "Who Claude plays: name (made up), title, company type, mood, hidden concerns", "goal": "What the recruiter must achieve", "success": ["Criteria the coach scores against"] },
  "flags": ["Anything a trainer must check before teaching: legal, ethics, or an Eden decision Kev or Nick has to make"]
}
```

## How much each lesson needs

| Field | Amount |
|---|---|
| `quiz` | 6 to 8 questions, each with 4 options. Test judgement on Eden scenarios, not trivia. |
| `cards` | 8 to 14 cards. |
| `roleplay` | One per lesson wherever a conversation is involved. It's optional for planning or leadership lessons, which can use a reflection-style scenario instead. |
| `sections` | 4 to 8 sections. Together with the frameworks, they hold the real teaching. Someone who never saw the video should be able to learn it from this. |

Every example is construction search. Personas are made up. Nothing names a real candidate or client.
