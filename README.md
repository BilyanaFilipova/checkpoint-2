# Checkpoint 2 · Playwright (individual)

Work **alone**, without help from your team. Time: about **2 hours**.
Deadline: **Monday 4 Jan, 08:00** (Classroom shows the exact time).

Covers sessions 15–19: config, locators, actions, waiting, assertions, structure.
It is fine if you do not finish everything — submit what you have.

## What you do

Read **SCENARIO.md** first. In short:

1. Write the `submitRequest` helper in `tests/helpers/requests.ts`.
2. Write the scenario tests in `tests/scenario/` (replace each `test.fixme`).
3. Fix the two broken tests in `tests/broken/` and explain each root cause in **FIXES.md**.

| Area | What we look for | Points |
|------|------------------|--------|
| Works | All tests pass in Chromium and Firefox, 5 times in a row | 25 |
| Locators | Role, label or text first; every test id or CSS locator has a comment saying why | 20 |
| Waiting | Web-first assertions only: no `waitForTimeout`, no `isVisible()` + `toBe(true)` | 20 |
| Structure | Independent tests, unique data, clear names, a sensible helper | 15 |
| Fixes | Root cause found and explained in FIXES.md, not hidden with retries | 20 |

## Setup (10 minutes)

You need the **City Services Portal** running on your machine (the same one we use in class):
UI on http://localhost:5173, API on http://localhost:3001.

```bash
# unzip the starter zip from Classroom, then:
cd checkpoint-2
npm install
npx playwright install chromium firefox
cp .env.example .env        # Windows (cmd): copy .env.example .env
```

Check the setup — both smoke tests must be green:

```bash
npx playwright test tests/smoke.spec.ts
```

## Run the tests

```bash
npm test                                  # everything, Chromium and Firefox
npm run test:scenario                     # only your scenario tests
npm run test:broken                       # only the broken tests
npx playwright test --ui                  # UI Mode: watch, step through, pick locators
npm run report                            # open the last HTML report
```

Before you submit, run the same check we will run:

```bash
npm run check                             # Chromium + Firefox, 5 times in a row
npx playwright test --workers=4           # in parallel
npm run typecheck                         # TypeScript must show no errors
```

## Done when

- `npm run check` is green (or as green as you could get it)
- `npm run typecheck` shows no errors
- no `test.fixme`, `test.only`, `waitForTimeout` or retries left in the code
- FIXES.md has a root cause and a fix for both broken tests

## Submit

Put your project in **your own GitHub repository**:

```bash
git init
git add .
git commit -m "Checkpoint 2 - <your name>"
git branch -M main
git remote add origin <the URL of your new, empty GitHub repository>
git push -u origin main
```

The repository must be **public**, or **private with the trainer invited** as a collaborator.
Then paste **one link** in Classroom and click **Turn in**:

- the link to your repository, **or**
- the link to a pull request, if you prefer to work on a branch and open one.

Check that `.env`, `node_modules/`, `test-results/` and `playwright-report/` are **not** in the repository
(`.gitignore` already takes care of that).
