# EventHub – Add New Event Test Plan

## Application Overview

EventHub (https://eventhub.rahulshettyacademy.com) is a QA practice app for discovering and booking events.
This plan covers the **Add New Event** feature: an authenticated user creates an event from the Admin page
(`/admin/events`) and verifies it appears in the event lists (admin "All Events" table and the public
`/events` listing).

### Observed behaviour (from exploration)

- Login at `/login` (fields: Email, Password; button: Sign In). Success redirects to `/` and shows the user's email and a Logout button in the nav.
- Admin page `/admin/events` (nav button "Admin" / footer link "Manage Events") has a **+ New Event** form and an **All Events** table with a "N total" counter.
- Form fields:
  - Title* (text, `data-testid=event-title-input`)
  - Description (textarea)
  - Category* (select: Conference [default], Concert, Sports, Workshop, Festival)
  - City* (text)
  - Venue* (text)
  - Event Date & Time* (datetime-local, value format `YYYY-MM-DDTHH:mm`)
  - Price ($)* (number)
  - Total Seats* (number)
  - Image URL (optional)
  - Submit button: **+ Add Event** (`data-testid=add-event-btn`)
- Info banner: "You can add up to **6 events**. Once the limit is reached, your oldest event is automatically replaced when you add a new one."
- Seed events (Dilli Diwali Mela, Hollywood Monsoon Night — Los Angeles, World Tech Summit) are marked **Featured** and **Read-only**. User-created events have **Edit** and **Delete** actions.
- After a successful add: toast "Event created!", counter increments, new row is appended with columns Title / Category / City / Date (`D Mon YYYY`) / Price (`$2,000`) / Seats (`100/100`) / Actions.
- The new event also appears on `/events` as a card (category badge, title, date `Fri, 1 Jan`, `Venue, City`, price, "100 seats available", Book Now link to `/events/<id>`). Events with no image render without an image.
- The `/events` City filter lists only Mumbai, Bangalore, Delhi, Hyderabad, Chennai, Pune (a user-created event in another city, e.g. New York, is not filterable by city).

### Test data

| Field | Value |
|---|---|
| Login email | venkat@demo.com |
| Login password | Venkat@2000 |
| Title | New Year Fest |
| Description | Celebration event |
| Category | Festival |
| City | New York |
| Venue | Time Square |
| Date & Time | 2027-01-01T20:00 |
| Price | 2000 |
| Total Seats | 100 |

> Use unique titles per run (e.g. append a timestamp) so scenarios stay independent and assertions target the right row. Clean up created events via the row's Delete button in teardown.

### Common precondition (all scenarios)

Fresh browser context, user is **logged in** as venkat@demo.com (see Scenario 1 for the login flow, or reuse stored auth state) and starts on `https://eventhub.rahulshettyacademy.com/admin/events`.

---

## Test Scenarios

### 1. Happy path

#### 1.1 Add a new event and verify it is created in the event list

**Seed:** `tests/seed.spec.ts`

**Steps:**
1. Navigate to `https://eventhub.rahulshettyacademy.com/login`.
2. Enter `venkat@demo.com` in the Email field and `Venkat@2000` in the Password field.
3. Click **Sign In**.
4. Click **Admin** in the top navigation (or open `/admin/events`).
5. Note the current value of the "N total" counter next to the "All Events" heading.
6. In the **+ New Event** form enter: Title `New Year Fest`, Description `Celebration event`, Category `Festival`, City `New York`, Venue `Time Square`, Event Date & Time `2027-01-01T20:00`, Price `2000`, Total Seats `100`. Leave Image URL empty.
7. Click **+ Add Event**.

**Expected results:**
- After step 3, URL is `/` and the nav shows `venkat@demo.com` and a Logout button.
- After step 7, a toast "Event created!" is displayed.
- The "N total" counter increases by 1.
- A new row appears in the All Events table with: Title `New Year Fest`, Category `Festival`, City `New York`, Date `1 Jan 2027`, Price `$2,000`, Seats `100/100`, and **Edit** and **Delete** buttons (no "Featured" badge, not "Read-only").
- Existing seed rows remain unchanged.

#### 1.2 New event is visible on the public Events page

**Steps:**
1. Create the event `New Year Fest` as in 1.1.
2. Click **Events** in the top navigation (`/events`).
3. Locate the card titled `New Year Fest`.
4. Click the card title / **Book Now**.

**Expected results:**
- Step 3: card shows category `Festival`, `Time Square, New York`, `$2,000`, `100 seats available`.
- Step 4: navigates to `/events/<id>` and the detail page shows the same title, venue/city, price and seat count.

#### 1.3 Created event persists after reload and re-login

**Steps:**
1. Create the event as in 1.1.
2. Reload the page.
3. Click **Logout**, then log in again with the same credentials and open `/admin/events`.

**Expected results:**
- The event is still listed after reload and after re-login with identical field values.

#### 1.4 Form is reset after successful submission

**Steps:**
1. Create the event as in 1.1.
2. Inspect the form fields.

**Expected results:**
- All form fields are cleared / reset to defaults (Category back to Conference) so a second event can be entered. *(Record actual behaviour; flag if values remain.)*

#### 1.5 Add event with every field including Image URL

**Steps:**
1. Fill all fields as in 1.1 and set Image URL to a valid image URL (e.g. `https://picsum.photos/400/300`).
2. Click **+ Add Event**.
3. Open `/events`.

**Expected results:**
- Event is created; the card on `/events` displays the supplied image.

#### 1.6 Each category can be selected and is saved

**Steps:**
1. For each of Conference, Concert, Sports, Workshop, Festival: add an event with that category (unique titles).
2. Check the Category column of each created row.

**Expected results:**
- Each row shows the selected category. (Mind the 6-event limit: delete between iterations.)

---

### 2. Validation and negative scenarios

For each scenario: all other fields hold valid data from the test data table; the event list must be unchanged and no "Event created!" toast must appear.

#### 2.1 Empty form submission

**Steps:**
1. Click **+ Add Event** without entering anything.

**Expected results:**
- Browser validation blocks submission and focuses the first required field (Title). The counter does not change.

#### 2.2 Each required field missing (Title, City, Venue, Event Date & Time, Price, Total Seats)

**Steps:**
1. Leave one required field empty, fill the rest, click **+ Add Event**.
2. Repeat for each required field.

**Expected results:**
- Submission is blocked with a "required" validation message on the empty field; no event is created.

#### 2.3 Whitespace-only Title / City / Venue

**Steps:**
1. Enter `   ` (spaces) in Title, fill the rest, submit. Repeat for City and Venue.

**Expected results:**
- Event is rejected or the value is trimmed and flagged as invalid. *(Record actual behaviour; creating a blank-titled event is a defect.)*

#### 2.4 Negative price

**Steps:**
1. Enter `-100` in Price, submit.

**Expected results:**
- Submission is rejected with a validation message; no event is created.

#### 2.5 Zero and boundary price

**Steps:**
1. Enter `0` in Price, submit.
2. Repeat with `0.01` and `99999999`.

**Expected results:**
- Behaviour is consistent and documented (free event accepted or rejected). Large values are formatted correctly (`$99,999,999`) without layout break.

#### 2.6 Invalid Total Seats (0, negative, decimal)

**Steps:**
1. Enter `0`, submit. Repeat with `-5` and `10.5`.

**Expected results:**
- Each is rejected with a validation message; no event is created.

#### 2.7 Non-numeric input in Price / Total Seats

**Steps:**
1. Try typing `abc` into Price and Total Seats.

**Expected results:**
- Number inputs do not accept letters; fields stay empty and required validation applies.

#### 2.8 Past event date

**Steps:**
1. Enter a past date (e.g. `2020-01-01T10:00`), submit.

**Expected results:**
- Either rejected with a message or accepted. *(Record actual behaviour; accepting past dates may be a defect.)*

#### 2.9 Invalid Image URL

**Steps:**
1. Enter `not-a-url` in Image URL, submit.

**Expected results:**
- Validation error, or event created with a graceful fallback (no broken-image icon/layout break). *(Record actual behaviour.)*

#### 2.10 Long and special-character input

**Steps:**
1. Enter a 300-character Title and a Venue containing `<script>alert(1)</script> & "quotes" 'apostrophes'`, submit.
2. View the row and the `/events` card.

**Expected results:**
- No script executes; text is escaped and displayed literally. Long text is truncated/wrapped without breaking the layout, or rejected with a length message.

#### 2.11 Duplicate event

**Steps:**
1. Add `New Year Fest` twice with identical data.

**Expected results:**
- Behaviour is consistent (both created as separate rows with distinct IDs, or duplicate rejected). Counter reflects the real number of rows.

---

### 3. Limits and list behaviour

#### 3.1 Six-event limit replaces the oldest event

**Steps:**
1. Delete all user-created events so the count is the baseline (3 seed events + 0 user events).
2. Add user events `E1` … `E6` (unique titles) one by one; record the counter after each.
3. Add a 7th event `E7`.

**Expected results:**
- Up to 6 user events are retained. After adding `E7`, the oldest user event (`E1`) is automatically removed and `E7` is present. Seed (Read-only) events are never replaced. Verify in both the admin table and `/events`.

#### 3.2 Counter matches table rows

**Steps:**
1. Add and delete events, comparing the "N total" counter to the number of table rows each time.

**Expected results:**
- The counter always equals the number of rows.

#### 3.3 Seed events are read-only

**Steps:**
1. Inspect the Actions column for Dilli Diwali Mela, Hollywood Monsoon Night — Los Angeles, World Tech Summit.

**Expected results:**
- Shows "Read-only"; no Edit/Delete buttons.

#### 3.4 Created event can be deleted (clean-up path)

**Steps:**
1. Create `New Year Fest`.
2. Click **Delete** on its row. Confirm if a dialog appears.

**Expected results:**
- Row is removed, counter decrements, and the card disappears from `/events`. *(During exploration a single click did not remove the row immediately; confirm whether a confirmation dialog or delay is involved.)*

#### 3.5 Search and filters find the new event

**Steps:**
1. Create `New Year Fest` (Festival, New York).
2. On `/events`, type `New Year` in "Search events, venues…".
3. Reset search; set Category filter to Festival.
4. Reset; set City filter to each available city.

**Expected results:**
- Search and Category filter show the new event. City filter lists only Mumbai, Bangalore, Delhi, Hyderabad, Chennai, Pune, so `New York` cannot be selected (note as an observation / possible gap).

---

### 4. Access control and session

#### 4.1 Unauthenticated access to admin page

**Steps:**
1. With no session, open `https://eventhub.rahulshettyacademy.com/admin/events` directly.

**Expected results:**
- User is redirected to `/login` (or denied); the form is not accessible.

#### 4.2 Session expiry / logout during creation

**Steps:**
1. Open `/admin/events`, fill the form.
2. In another tab log out.
3. Click **+ Add Event**.

**Expected results:**
- Event is not created; user is prompted to log in or sees an error. No partial data is saved.

#### 4.3 Data isolation between users

**Steps:**
1. Create an event as venkat@demo.com.
2. Log out and log in as a different registered user.

**Expected results:**
- The other user's admin list does not show venkat's event (the app advertises an isolated sandbox per user). *(Requires a second test account.)*

#### 4.4 Login with invalid credentials (precondition guard)

**Steps:**
1. On `/login` enter `venkat@demo.com` with password `wrong`, click **Sign In**.

**Expected results:**
- Error message is displayed, user stays on `/login`, admin page remains inaccessible.

---

### 5. UI and usability

#### 5.1 Keyboard-only creation

**Steps:**
1. Using only Tab / Shift+Tab / arrow keys / Enter, complete and submit the form.

**Expected results:**
- Tab order follows visual order; Enter on the submit button creates the event; focus is visible.

#### 5.2 Toast dismissal

**Steps:**
1. Create an event, then click **×** (Dismiss) on the "Event created!" toast; repeat and let it auto-dismiss.

**Expected results:**
- Toast closes on click and auto-disappears after a short time.

#### 5.3 Double-click on Add Event

**Steps:**
1. Fill the form and double-click **+ Add Event**.

**Expected results:**
- Only one event is created (no duplicate rows).

#### 5.4 Responsive layout

**Steps:**
1. Resize viewport to mobile width (375×667) and tablet (768×1024), open `/admin/events`.

**Expected results:**
- Form and table remain usable (no overlapping or clipped controls; table scrolls or stacks).

---

## Notes for automation

- Existing page objects in `pages/` and data in `test-data/eventData.ts` (title `New Year Fest`, venue `Time Square`, city `New York`, price `2000`) match the happy-path data above; extend with category, date, description and seats.
- Locators observed: `getByTestId('event-title-input')`, `getByTestId('add-event-btn')`, `getByLabel('Category*')`, `getByRole('textbox', { name: 'City*' })`, `getByRole('textbox', { name: 'Venue*' })`, `getByRole('textbox', { name: 'Event Date & Time*' })`, `getByRole('spinbutton', { name: 'Price ($)*' })`, `getByRole('spinbutton', { name: 'Total Seats*' })`, `getByRole('row', { name: /<title>/ })`.
- Assert the toast with `getByText('Event created!')` and the row with `toContainText` on Title / City / `$2,000` / `100/100`.
- Always clean up created events (UI Delete or API) to avoid hitting the 6-event limit across runs.
