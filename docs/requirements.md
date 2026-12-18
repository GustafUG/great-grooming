# Requirements
**Written by Juan-ugent**

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A user can book an available time slot with the features he or she desires and receive a confirmation| The staff has to know whether they have a pet comming for a grooming along with the main characteristics of said pet so that they can prepare | Book a grooming sesion of either size, fill in made-up details then see if a confirmation message appears and if in the admin page the reservation is listed | not yet: not built |
| R2 | The same timeslot cannot be booked multiple times | Avoids double bookings of the same timeslot which avoids customers getting angry at staff | After having done a booking try and repeat said booking with the same timeslot, the book button should be deactivated | not yet: not built |
| R3 | A new user can navigate the site effectively and preform a booking quickly | Lowers the demand the server faces while having a streamlined booking process avoids users being frustrated which could result in them not booking with us| Give a new user the task to book a grooming for a large dog at a given time with fictional data and time them, they should be able to preform the booking in under 3 minutes | not yet: to be done|
| R4 | A user can search through different types of services to find the ones they want quickly | Allows for a more streamlined booking process for customers that already know what they want| In the filter of the user view of the webpage filter for dogs and check only dog groomings show up| not yet: not built|
| R5 | All the information about the booking has to be included in the same place before they book| Enables that the user can check information about their booking such as what they type of grooming session they are booking, at what time and what is the price | Try doing a booking in the user-view of the page and make sure that the type of service, timeslot chosen and price are all in the same screen without the need to scroll  and is placed before the booking is finalised| not yet: to be built|
| R6 | An administrator can check which bookings have been made and be able to delete them| Staff is able to check which tyes of pets are expected to come and thus prepare for them |Create a made-up booking request then check that in the /admin page the details are shown and then cancel the request. When reloading check that the booking remains canceled| not yet: to be built|
