# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**

The Login locator matched six buttons, causing a strict mode violation. After adding exact: true to the Login locator, I ran the test again. The Login button was located successfully, but the header visibility assertion failed with "Expected: true, Received: false".

**Root cause (why it failed):**

The Login button name was not matched exactly, so the locator also matched the Prefill buttons. The fixed 500 ms wait was not always enough for the header to appear, and isVisible() checked its visibility without waiting for it to become visible.

**Fix (what I changed and why this is the right fix):**

I added exact: true to uniquely identify the Login button and replaced the fixed wait and boolean assertion with await expect(page.getByRole('banner')).toBeVisible(). This web-first assertion automatically waits for the header to become visible. The corrected test passed in both Chromium and Firefox.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**

The second test failed when I ran it separately because createdTitle was undefined. The first test also failed because the success message locator matched two elements.

**Root cause (why it failed):**

The second test depended on a shared variable initialized by the first test. The tests were not independent and could fail when executed separately or in different workers.

The success message locator also matched two elements containing identical text.

**Fix (what I changed and why this is the right fix):**

I removed the shared variable and used uniqueTitle() and submitRequest() in both tests. Each test now creates its own request and can run independently.

I also used a test ID to uniquely identify the correct success message and added a comment explaining why this locator was necessary.

Verification:

All four tests in the broken test suite passed with two workers in Chromium and Firefox.
All 18 tests passed in Chromium and Firefox with two workers.
All 90 test executions passed when running both browsers five times with two workers.
With four workers, Firefox sometimes failed due to timeouts. This may be related to machine load, but the exact cause remains unconfirmed.
TypeScript type checking completed without errors.

I did not increase the timeouts or add retries or fixed waits.