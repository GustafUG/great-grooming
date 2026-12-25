For teams; a learner working alone can delete this file.

# Content and structure

Written by: Kevin-UGent

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table> 

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Services: name, summary, what is included, day and opening hours | Which service does my pet need, and what do I get? | The list of services our team agreed on | Content model and data, in `/admin` | Home page, Grooming page, each service's page | checked |
| Time slots and places left | When can I come, and is there room? | The opening times our team agreed on | Content model and data, in `/admin` | Each service's page | checked |
| Groomers: name and short description | Who will take care of my pet? | The made-up groomers our team agreed on | Content model and data, in `/admin` | Each service's page, each groomer's page | checked |
| Pricing rule | What will it cost? | The pricing rule our team agreed on | Content model and data, in Site facts | Home page | checked |
| Place and e-mail address | Where is the salon, and how do I contact it? | The place and e-mail address our team agreed on | Content model and data, in Site facts | Contact page, each service's page, the confirmation page | checked |
| Bookings: name, e-mail address, chosen time, note | Is my appointment saved? | What the user types in the booking form | The user, through the form (editors read them in `/admin`) | Each service's page, the confirmation page | checked |
| About text | Who is behind Great Grooming? | What our team wrote about ourselves | Content model and data, in `/admin` | About page | written |



## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Services (slug: `clinics`) | name, slug, day, start time, end time, summary, included, image (optional, from the media library), groomers |
| Groomers | name, slug, description |
| Time Slots | service, starts at, places |
| Bookings | time slot, name, e-mail address, note |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Services and Time Slots | One-to-many: one service has many time slots, each time slot belongs to one service |
| Time Slots and Bookings | One-to-many: one time slot has many bookings, each booking is for one time slot |
| Services and Groomers | Many-to-many |

- **Our many-to-many:** Services and Groomers. A service can have several groomers, and a groomer works on several services. The link is stored once, on the services. Each service's page (`/services/<slug>`) lists its groomers under "Groomers", and each groomer's page (`/groomers/<slug>`) lists their services under "Services by" and the groomer's name.
- **Our drawing:** ![Our content model](content-model.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what Great Grooming is, shows our services and "What makes us different?" | Grooming, each service's page, About, Contact |
| Grooming | `/services` | Lists all our grooming services, each with "Book a time slot" | Each service's page |
| A service's page | `/services/<slug>` | Shows the service, its groomers and the booking form | Each groomer's page, the confirmation page |
| A groomer's page | `/groomers/<slug>` | Shows a groomer's experience and the services they work on | Each service's page |
| About | `/about` | Tells who is behind Great Grooming | Contact |
| Contact | `/contact` | Shows the place and the e-mail address | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/services/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist shows "We could not find that page", with the buttons "Go to the home page" and "See our grooming" |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Grooming", "About", "Contact"
- **Why users will understand these words:** Pet owners come to the site to find grooming for their pet, so "Grooming" says directly where the services are. We chose it over "Services" because it names what we offer. "About" and "Contact" are the words every small business site uses, because they are straightforward.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Submit an appointment booking request

1. On the home page, the user chooses "Grooming" in the menu.
2. The Grooming page lists our services. Under "Full Service", the user chooses "Book a time slot".
3. The service's page shows "At a glance", "About the grooming", "Groomers" and "Book a time slot".
4. Under "Book a time slot", the user picks a time under "Choose a time", fills in "Your name" and "Your e-mail address", and chooses **Book this slot**.
5. The page "Booking saved" says: "Your booking is saved." Under "Your booking" it shows the service, the time and the place.

**Task 2:** Find information about Great Grooming and its grooming services

1. On the home page, the user chooses "Grooming" in the menu.
2. The Grooming page lists our services. The user opens "Full Service".
3. The service's page lists its groomers under "Groomers". The user opens "Annelies Peeters".
4. The groomer's page shows her experience and, under "Services by Annelies Peeters", every service she works on.
