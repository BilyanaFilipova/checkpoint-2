# Scenario · A citizen reports a broken street light

John (a citizen) logs in to the City Services Portal, reports a broken street light
through the New Request wizard and then finds his request in **My Requests**.
Your job is to cover this journey with tests you would trust in a real project.

## Step 1 · Write the `submitRequest` helper (`tests/helpers/requests.ts`)

Several tests need a submitted request, so the wizard steps live in one place.
The hints are in the comment above the function. Use the values below or your own.

| Step | Heading | Fields |
|------|---------|--------|
| 1 | Basic Information | Title, Description (30+ characters), Category (e.g. *Roads & Infrastructure*) |
| 2 | Location Details | Street Address, City, Postal Code, Location Description |
| 3 | Contact Information | Email, Phone (e.g. +359888123456) |
| 4 | Additional Details | the checkbox *I agree to the terms and conditions* |
| 5 | Review | the **Submit Request** button |

After the click the portal shows *"Your service request has been submitted successfully! Redirecting..."*
and opens **My Requests** (`/citizen/requests`) about 2 seconds later.

## Step 2 · Write the scenario tests (`tests/scenario/`)

| # | Test | What it must check |
|---|------|--------------------|
| 1 | Wrong password | Log in as the citizen with a wrong password: the error *Invalid email or password* is shown and the URL is still `/login`. |
| 2 | Title too short | On step 1 type a 4-character title and click **Next**: *Title must be at least 5 characters* is shown and the wizard is still on step 1. |
| 3 | Request in My Requests | Submit a request with a **unique** title, search for it in My Requests: exactly **one** row is shown and its status is *Submitted*. |
| 4 | Request details | Open your request from My Requests with its **View Details** button: the details page shows its title. |

Good to know:

- My Requests has **two** search boxes: the one in the *Filter Requests* panel (placeholder *Search requests*)
  and the grid toolbar's quick filter. Use the first one.
- Each test creates its own request. A test must never rely on data another test created.
- Data rows of the grid are `row`s that contain `gridcell`s; the header row does not.

## Step 3 · Fix the two broken tests (`tests/broken/`)

Each file has a comment that tells you how to make it fail. For each test:

1. Reproduce the failure and read the error (the HTML report and the trace help).
2. Find the **root cause**: why does it fail, not where.
3. Fix the cause. Retries, longer timeouts and `waitForTimeout` do not count as fixes.
4. Write the cause and the fix in **FIXES.md**.

## Stretch (only when everything above is green)

- Status filter: choose *Submitted* in the Status filter; no row with another status is shown.
- Refactor the long wizard flow in `tests/broken/my-requests.spec.ts` to use your `submitRequest`.
