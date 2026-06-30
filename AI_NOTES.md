# AI Notes

The assignment asks how I used AI tools. Here is an honest summary.

## What I used

I used **Claude** as a helper while building this project. I used it to plan how to organize the code, to write the code for each part, and to explain things I wasn't sure about. My main goal was to understand how the whole system works — not just to copy code — so that I can explain every part of it.

## How I worked with it

I built the project one part at a time instead of asking for everything at once. For each file I first asked Claude to explain what it does and why, then to write the code, and I made sure I understood it before moving on. This way I stayed in control of the project and understood the decisions behind it.

## Examples of how I used it

- I asked it to help me split the project into separate parts (routes, controller, service, storage, processor, validation, errors) so the code would be organized and easy to follow.
- I asked it to explain why the create-job request should return right away instead of waiting for the processing to finish. This is why a new job is returned immediately as "pending" and the processing happens in the background.
- When my first attempt at input validation was not clear enough, I asked it to make the checks safer — for example, to only check optional fields if they were actually sent, and to set default values for the list query.

## A time the AI was wrong

When I was setting up Git, the ignore file (`.gitignore`) was placed in the wrong folder, so the large `node_modules` folder was being added to Git by mistake. I noticed this when I checked the tracked files and saw hundreds of `node_modules` entries. I fixed it by moving the ignore file to the right place and removing `node_modules` from Git. The lesson: always check that something actually worked instead of assuming it did.

## A suggestion I changed

At first the short job ID was created using `Math.random()`. I preferred to use Node's `crypto` module instead, because it gives more random values and a smaller chance that two jobs get the same ID.

## Summary

AI helped me build faster and understand the design, but the decisions, the checking, and the fixes were mine. My goal was to be able to explain the whole project in an interview — which is how I worked on it.
