# Study Planner

A simple study planner where you add tasks, mark them done, delete them and filter them. Your tasks are saved in the browser, so they are still there after a refresh.
**Live demo:** [https://tolera-g.github.io/Study-Planner/](https://tolera-g.github.io/Study-Planner/)

![Study Planner screenshot](assets/screenshot.png)

## Features

- Add a task with a title, an optional subject and an optional due date
- Validation: empty or spaces-only titles are rejected
- Mark tasks as done or undo them
- Delete tasks
- Filter by All, Active or Completed
- Counter showing how many tasks are done
- Tasks are saved with LocalStorage and loaded on startup

## Technologies

- HTML
- CSS
- JavaScript (no libraries)
- Browser LocalStorage

## How to run

1. Download or clone this repository.
2. Open `index.html` in a browser, or open the folder in VS Code and run it with the Live Server extension.

No installation is needed.

## How it works

The app keeps all tasks in one `tasks` array, which is the single source of truth. Every user action follows the same pattern:

1. The user does something (submit the form, click a button).
2. The `tasks` array is updated.
3. `render()` redraws the page from the array.

A single click listener on the list handles both the Done and Delete buttons (event delegation).

## What I learned

- Keeping state in one array and drawing the screen from it
- Event delegation with `data-*` attributes
- Saving and loading data with LocalStorage, `JSON.stringify` and `JSON.parse`
- Handling corrupted saved data with `try/catch`
- Updating arrays without changing the original (`filter`, `map`, spread)

## Known limits

- Tasks are stored only in this browser. Clearing the browser data deletes them.
- There is no way to edit a task after adding it.