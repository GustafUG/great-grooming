# Project brief
**Written by:** Tanja 

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** Great Grooming helps pet owners as potential or customers to find suitable grooming services for their dogs or cats, so that the salon can understand their needs and have their requests for bookings made through the website. 
- **Who runs it:** Great Grooming is a fictional pet grooming salon, and their website is run by project team 23 of Creating Value with Websites at UGent. 
- **What it offers:** The website provides information about the cat and dog grooming services available at the salon, introduces and provides information about the salon itself and the groomers/employees, and lets visitors/customers submit booking requests for grooming appointments. 
- **Real or made up:** Great Grooming is a made up business made for the academic group project at Universiteit Gent's Creating Value with Websites module. It does not operate as a real salon and any bookings made do not result in any real appointment for pet grooming services. 

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Visitors/Pet owners | Explore the grooming services available, learn about the salon and its groomers, and submit an appointment booking request | An understanding of the services available, and if a booking request is submitted, a confirmation that their information has been saved. |
| Groomers/Employees/Administrators | View any submitted appointment booking request and access the information related to booking, as well as access to view and change information available on the website | Access to view and cancel the submitted booking request, access to the information needed for the appointment |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://www.wamigrooming.com/en | 17/12/2026 | The website shows all their grooming services and salon locations. The website continuously has a button available on the screen at all times to lead to a booking appointment form, showing the primary task as the transactional task and the importance of it being easily accessible and easy to contact or book. |
| https://www.groomingperfect.be/ | 17/12/2026| The website explains its grooming services clearly and introduces the salon owner showcasing the value of combining service information available as an informational task and a personal introduction to build trust. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Which grooming services and pet categories will be in the final version exactly | The team will agree on the final service list and categories before completing the website's content |
| Whether visitors can understand the appointment-request booking process and complete it without difficulty | The team will test the primary task with a user, or conduct a self-test if an external tester is unavailable, and record the findings in the test report. |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Submit an appointment booking request 
   - **Type:** Transactional 
   - **Outcome:** The visitor completes and submits an appointment booking request. The website saves the request in its database and makes it accessible through the admin system and displays a submission confirmation. 
   - **When it fails:** The visitor cannot submit their request, and the business cannot keep track of their bookings or access the information needed to review for services and bookings.
2. **Task 2:** Find information about Great Grooming and its grooming services. 
   - **Type:** Informational 
   - **Outcome:** The visitor can explore the grooming services, learn about the available services, learn about the groomers and understand what the business offers for dogs and cats.
   - **When it fails:** Visitors may not understand which services are available or whether the salon is suitable for their pets, making them less likely to submit an appointment booking request, which would also result in the salon losing out on business too. 

**Why task 1 must work first:** The appointment booking request function is the primary task as it allows the visitors to take action in securing a service, and ensures that submitted booking requests are stored for the team to view as it contains important information relevant to providing a satisfactory delivery grooming service. Although informational task helps visitors understand what the business offers and helps them make informed decisions, it does not surpass the importance of the surety of being able to book an appointment which leads to the business likely securing payment which they need in order to survive. Both tasks are important, but transactional function must work reliably for the website to fulfil its main purpose. 

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The project is developed by students with limited academic timeframe available and no budget. Great Grooming is fictional, so there are no real salon employees or customers t manage appointments, therefore the booking function is for demonstration, grading and testing purposes only. 

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online Payments | The website is an academic project and does not process real customer transactions | The project becomes a real operating business that needs customers to be able to pay online |
| Customer accounts and appointment history | These features are not necessary for the two main user tasks and would complicate the project unnecessarily. | The business needs returning customers to log in and manage their previous or upcoming appointments, or set up a loyal customers programme. |
