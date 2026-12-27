For teams; a learner working alone can delete this file.

# Design rationale
## Written by Tanja

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches
![Home page sketched at laptop width](mockup-home-laptop.jpg.jpg)

![Home page sketched at phone width](sketch-home-phone.png.png)

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:** The homepage on a laptop vs a phone
- **What we changed between them:** The laptop version shows the four services and the four highlights in one row whilst the phone version shows them on top of eachother.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| Cloud Puff #FFF7D6 | Page background, navigation banner, text on navy buttons |
| Buttercup Sky #FFF2B2 | Service cards |
| Sunwashed #FFE08A | Main booking button and footer |
| Dewy Blue #A8C6E7 | What makes us different? band |
| Morning Breeze #7FA8D6 | Image placeholders |
| Navy #1F3A5F | Text and card booking buttons |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Navy | Cloudpuff | 10.68:81 | WCAG contrast formula |

- **Our fonts and sizes:** Cormorant Garamond 600 for headings and Inter for body text. The default body size is 1.0625rem
- **Why these colours and fonts fit our users:** Yellow gives the site a bright friendly, and inviting feeling to the users and blue suggests cleanliness an freshness which aligns with the service offering of the company of cleaning your animals. Navy keeps text readable on both. The serif headings give the salon friendly and upscale feel while the plain body font makes service details which are important easy to read. 

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Large header photo with navigation banner and booking button, services below, services available show 2 in a row | same order, but services appear all in one row side by side |
| Grooming page | Header and service cards in a row with 2 in a row, therefore 2 rows and 2 columns total| Header and service cards all in a row |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Signifiers | Booking buttons are rounded, filled buttons with a text label | Service Cards |
| Fitt's law | Large buttons that span the card width | "Book a time slot" on each service available's card |
| Visibility of the system status | Each service shows its day and time before booking | On the service cards |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Booking form, available on each service page (/services/[slug])

| State | What the user sees |
| --- | --- |
| Empty | When there are free upcoming slots, the form appears with no time selected. A time, name and e-mail are required and the note is optional. The button says "Book this slot" and a notice asks for made-up details. Full slots are disabled and marked "Full". If there are no slots or all are full, the form is not shown, and a "Fully booked" notice appears when all are full. |
| Pending | 	The button is disabled and says "Saving your booking…", which is also announced to screen readers. The fields stay visible. |
| Invalid | 	A red "Not saved" box takes keyboard focus and lists what to correct. Each problem also appears beside its field, and entered values stay. |
| Full | 	If the slot fills during submission, the form shows "Not saved" and "This slot is full. Choose another time." The time selection is cleared. |
| Failed | A server error shows "Not saved" and asks the user to try again in a minute. More than five requests in an hour asks them to try again after an hour. A lost connection or answer shows "Not confirmed", because the booking may exist. Typed values stay and retrying is described as safe. The hidden anti-bot field gives a general "not saved" message. |
| Repeated | The disabled button prevents a normal double press. Resending the same slot and e-mail after a lost reply opens the original confirmation without a duplicate. Reusing the form for a different slot or e-mail asks the user to reload the page. |
| Saved | The user is sent to a confirmation page showing "Booking saved", a green "Saved" notice, the service, time and place, and: "Your booking is saved. This is a practice project: use made-up details; no one will contact you." An invalid confirmation link shows a warning instead. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** A yellow, blue and navy palette, new fonts, a floating navigation banner, a layout inspired by a golf club landing page found on pinterest (large header photo, image cards and a rounded highlights band), pet photos and wording about dogs and cats and grooming.
- **What we kept from the starter, and why it fits our users:** We kept the booking structure and confirmation, as well as the online admin page structure; these all suited our users because they help prevent overbooking and duplicate booking like the starter page did and states what honestly has happened to the users about their booking confirmation. 
