# Daily 10 practice task list

This small Vue 3 and TypeScript app is the optional practice repo for the Software Developer track. It provides synthetic tasks, a task count, and a dependency-free check.

## Run the checks

Use Node.js 22.18 or later. Open this folder in your terminal and run:

```sh
node --test task-count.test.mjs
```

The starter has two passing tests. To see the optional Vue interface, run `npm install` and `npm run dev`. The lesson checks run directly with Node, so installing dependencies is only needed for the Vue preview.

For the guided edit, work in a disposable copy. If you want Git to track changes, create a baseline before asking Claude to edit:

```sh
git init
git add .
git commit -m "Save the practice starting point"
```

The starter intentionally leaves two behaviours to investigate in the lessons. Keep a clean copy of the ZIP so you can start either exercise independently.

## Refresh the download

After editing this fixture in the Daily 10 repo, run the following from the repo root so the published download matches the source:

```sh
zip -X -j public/practice/developer-task-list.zip examples/developer-task-list/*
```
