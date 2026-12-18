# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**

The Login locator matched six buttons. After fixing it, the header visibility check still failed.

**Root cause (why it failed):**

The button name was not matched exactly. The 500 ms wait was not always enough for the header to appear.

**Fix (what I changed and why this is the right fix):**

I added exact: true to uniquely identify the Login button and replaced the fixed wait and boolean assertion with await expect(page.getByRole('banner')).toBeVisible(). This web-first assertion automatically waits for the header to become visible. The corrected test passed in both Chromium and Firefox.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**

The second test failed when I ran it separately because createdTitle was undefined. The first test also failed because the success message locator matched two elements.

**Root cause (why it failed):**

The second test used data created by the first test. The tests were not independent. There was also an issue with the success message locator.

**Fix (what I changed and why this is the right fix):**

I removed the shared variable and used uniqueTitle() and submitRequest() in both tests. Each test now creates its own request. I also used a test ID to locate the correct success message.

Verification:

All four tests passed with two workers in Chromium and Firefox. With four workers, Firefox sometimes failed due to timeouts. This may be related to the machine load, but the exact cause is still unclear.

I did not increase the timeouts or add retries or fixed waits.