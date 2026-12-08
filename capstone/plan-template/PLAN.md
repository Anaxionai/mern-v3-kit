# Capstone plan

> **How to use this file.** Copy it to `capstone/PLAN.md` in your task folder. Your CP1 tasks fill it one part at a time, and task 14 checks that no part is empty or still template text.
> Keep every `##` heading, and the two `###` headings under Architecture, exactly as they are. Do not add other `##` or `###` headings. AxPlanner (the tool that turns your approved plan into tasks) finds each part by its heading.
> Lines that start with `>` are guidance. Delete them when you finish a part.
> Never put real personal data in the plan: no real names, phone numbers, Aadhaar or PAN numbers, or medical records.

## Product

> Task 7. Write the product's name, the brief you chose or "Own pitch", and the problem it solves in 3 or 4 sentences. Then name 2 to 4 kinds of user and what each one needs. Add your two reasons, and at least three things the product will not do.

**Name:**

**Brief:**

**Problem:**

**Users:**

-

**Why I chose it:**

1.
2.

**Not in this capstone:**

-

## Users and stories

> Task 8. List your kinds of user, one line each. Then write 10 to 15 stories, numbered S01, S02 and so on, each as "As a <user>, I want <goal>, so that <reason>".
> Under each story, write 2 to 4 acceptance criteria as Given, When, Then, with real values such as ₹500 or 09:30. At least one criterion of each story is an unhappy path: an error, an empty list or a forbidden action.
> Task 14 adds a priority (Must, Should or Could) and an estimate in hours to each story. A finished story looks like this:
>
> **S01.** As a patient, I want to book a free slot with a doctor, so that I do not queue at the clinic. Priority: Must. Estimate: 3 h.
> - Given Dr Rao has a free slot at 09:30, when I book it, then I see "Booked for 09:30".
> - Given the 09:30 slot is taken, when I try to book it, then I see "This slot is no longer free" (409).

Kinds of user:

-

**S01.** As a
- Given
- Given

## Data model

> Task 9. Design your MongoDB collections in six parts, in this order, each under its bold label below. Do not add `###` headings here.
> 1. Collections: one row per collection. Embed what is read together and stays small; reference what grows or is shared (P3).
> 2. Diagram: one Mermaid `erDiagram` or `classDiagram` with each collection, its main fields and types, and a labelled line for each reference.
> 3. Example documents: one ```json block per collection, with real-looking values. Ids are 24-character hex strings, money is integer paise (`feePaise: 50000`), and every document a user owns holds that user's id.
> 4. Indexes: every index with its keys, its options (unique, partial or TTL) and the query or rule it serves. Order compound keys by the ESR rule from P10 (equality, then sort, then range).
> 5. The hard rule: your product's one rule that must never break, such as one booking per clinic slot. Say how the database enforces it: a unique or partial index, a conditional update, or a transaction, as in RailSeat (P3).
> 6. Stories and collections: every story ID, and the collections it reads or writes.
> Replace the example lines in the tables and the diagram.

**1. Collections**

| Collection | One document is | Embeds | References, and why |
|---|---|---|---|
| `users` | one person who can sign in, with a `role` | — | replace this |

**2. Diagram**

```mermaid
erDiagram
  USERS ||--o{ ITEMS : "replace this"
```

**3. Example documents**

`users`:

```json
{ "_id": "replace this" }
```

**4. Indexes**

| Collection | Keys | Options | Query or rule it serves |
|---|---|---|---|
| `users` | `{ email: 1 }` | unique | Sign-in finds a user by email; no two accounts share an email |

**5. The hard rule**

- Rule:
- How the database enforces it:
- The test that proves it:

**6. Stories and collections**

| Story | Collections it reads or writes |
|---|---|
| S01 |  |

## API contract

> Task 10. Write the full contract in `openapi.yaml`, next to this file. Start from the kit's skeleton, `capstone/plan-template/openapi.yaml`, and check it with `npx --yes @redocly/cli lint capstone/openapi.yaml`. Then list every path here, with the roles allowed and the story IDs.

Full contract: [openapi.yaml](openapi.yaml)

| Method | Path | Roles allowed | Stories |
|---|---|---|---|
|  |  |  |  |

## Architecture

> Task 11. Two Mermaid diagrams. Label every arrow with what flows and the protocol, such as HTTPS and JSON, the MongoDB protocol, WebSocket, Redis or SMTP. If a C4 block does not draw on GitHub, redraw it as a `flowchart` with the same boxes and labels.

### Context

> Every kind of user (`Person`), your product as one `System`, and each outside system (`System_Ext`), such as MockPay or the email server. Then 3 to 5 sentences that explain the diagram. Replace the example lines.

```mermaid
C4Context
  title replace this
  Person(user, "User")
  System(product, "Your product")
  Rel(user, product, "Uses", "HTTPS")
```

### Containers

> Every running part inside one `System_Boundary`: the web app, the API, MongoDB and every other part, such as Redis, a worker or a WebSocket server, each with its technology and job. Then 3 to 5 sentences, and a list naming the container behind each of the six required parts. Replace the example lines.

```mermaid
C4Container
  title replace this
  System_Boundary(product, "Your product") {
    Container(api, "API", "Express 5, Node 26", "Rules and sign-in")
    ContainerDb(db, "Database", "MongoDB 8.0 replica set", "Stores the documents")
  }
  Rel(api, db, "Reads and writes", "MongoDB protocol")
```

## Decisions

> Task 12. Three decision records in `docs/adr/`, next to this file. The first is `0001-express-or-nestjs.md`; the other two are `0002-<short-name>.md` and `0003-<short-name>.md`. List them here, one line each, with a link to each file.

- [1. Express or NestJS for the API](docs/adr/0001-express-or-nestjs.md)
- [2. <the decision>](docs/adr/0002-<short-name>.md)
- [3. <the decision>](docs/adr/0003-<short-name>.md)

## Cost

> Task 13. State your assumptions first: users, requests a day, data stored and data sent out a month. Price the design on AWS in Mumbai (`ap-south-1`) and on one other cloud: Azure (Central India), Google Cloud (Mumbai) or DigitalOcean (Bangalore).
> Give each total in US dollars and in rupees, with the exchange rate and the date you checked the prices. Then name two cost traps and how your design avoids each, and say which cloud is cheaper and what would change that.

**Assumptions:**

**AWS (Mumbai, `ap-south-1`):**

| Service | Size | Unit price | $ a month |
|---|---|---|---|
|  |  |  |  |
| **Total** |  |  |  |

**Second cloud:**

| Service | Size | Unit price | $ a month |
|---|---|---|---|
|  |  |  |  |
| **Total** |  |  |  |

**Totals in rupees, exchange rate and date:**

**Cost traps:**

-

**Cheaper cloud:**

## Required parts

> Task 7 names a feature for each part, and task 14 completes the table. Keep all six rows. For the two "or" rows, write the option you chose under "My choice".

| Required part | My choice | Feature | Reused from | Stories | Milestone |
|---|---|---|---|---|---|
| Sign-in and roles | — |  | RailSeat (P5) |  |  |
| Payments or uploads |  |  |  |  |  |
| Live updates or a small AI answer feature |  |  |  |  |  |
| Tests and a pipeline with infrastructure as code | — |  | Shortly (P11) |  |  |
| Containers and Kubernetes | — |  | Shortly (P7), TiffinTrack (P12) |  |  |
| Observability, a real deploy and a cost report | — |  | TiffinTrack (P12), Shortly (P13) |  |  |

## Milestones

> Task 14. Three milestones, each with its stories and parts, its total hours and one demo sentence. Keep each near its budget. The budgets leave room for each module's course tasks and wrap-up. Do not plan more than about 20 hours a week.
> If a milestone is over its hours, move Could stories out first, then Should stories, and list what you moved.

**M1 Core (weeks 24 and 25), about 34 hours**

> Sign-in and roles, the Must stories, your payments-or-uploads part, the hard rule with its test, and tests for the core flows. Chat AI only.

- Stories and parts:
- Total hours:
- At the demo I will show

**M2 Extend (weeks 26 and 27), about 28 hours**

> The features you will build with a coding agent, your live-updates-or-AI part, Kubernetes, the pipeline with infrastructure as code, and observability.

- Stories and parts:
- Total hours:
- At the demo I will show

**M3 Ship (week 28), about 10 hours**

> The load test, the budget alarm and the real deploy, and the cost report.

- Stories and parts:
- Total hours:
- At the demo I will show

**Moved out to stay within the hours:**

-
