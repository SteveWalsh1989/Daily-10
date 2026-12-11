# The Daily 10

Ten minutes a day to do better work with Claude. Pick a track for your role and practise on a task you might face at work. Write a regression test that catches the right bug, trace a product decision back to its evidence, or check whether a user can recover from a failed booking. Each exercise gives you a way to judge Claude's answer for yourself.

**[Open The Daily 10](https://daily-10.vercel.app/)**

| Homepage in light mode                                                                                | Homepage in dark mode                                                                               |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| ![Light homepage with a lesson tip and four role-specific track cards.](readme-assets/home-light.png) | ![Dark homepage with the same four tracks and a different lesson tip.](readme-assets/home-dark.png) |

## Pick your track

The four tracks contain 183 lessons, including a Day 0 setup lesson for each role. Day 0 walks you through the Claude setup and links to a practice project, so you can try the exercises before applying them to your own work.

| Track                                                                         | Practice project                                                                           | Try a lesson                                                                                    |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| [Software Developer](https://daily-10.vercel.app/developer) · 58 lessons      | A task list with an open-task count that includes archived work.                           | [Write the failing test first](https://daily-10.vercel.app/developer/week/3#day-18)             |
| [Product Manager](https://daily-10.vercel.app/product-manager) · 43 lessons   | An invite-resend PRD with competing requests and a decision that changes the requirements. | [Revise a PRD when evidence changes](https://daily-10.vercel.app/product-manager/week/4#day-24) |
| [Product Designer](https://daily-10.vercel.app/product-designer) · 40 lessons | A studio booking prototype where a member's chosen time becomes unavailable.               | [Define good before critiquing](https://daily-10.vercel.app/product-designer/week/1#day-1)      |
| [QA](https://daily-10.vercel.app/qa) · 42 lessons                             | A preferences form with passing, failing, and flaky runs to investigate.                   | [Use Playwright traces as evidence](https://daily-10.vercel.app/qa/week/2#day-11)               |

## Try a tip on the homepage

Use the arrows on **Tip from the tracks** to browse lessons across all four roles. Select **Show tip** to read the takeaway and a prompt from that lesson. In this QA example, the prompt asks which parts of a decision can be automated and what could go wrong if the evidence is weak.

![An expanded QA tip with its takeaway, lesson prompt, and previous and next controls.](readme-assets/homepage-tip.png)

## Find a lesson or follow a plan

Each track opens in its **Lesson library**. Search by title, topic, or tag, or narrow the list to a category. Each result shows what you'll practise and how long it takes. Open a result to go straight to the exercise, or select **Start weekly plan** for a guided sequence.

![Product Designer lesson library with category counts, search, estimated times, and the weekly plan button.](readme-assets/lesson-library.png)

The **Week** view puts related exercises in order. In Software Developer Week 3, for example, you move from reproducing a bug to writing a failing test and verifying the fix. The **Category** view brings lessons on the same topic together across weeks. Both show your track progress.

| Weekly plan                                                                                                                    | Lessons by category                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| ![Week 3 with its focus, lesson list, and a check beside the completed regression-test lesson.](readme-assets/weekly-plan.png) | ![The Implementation category groups developer lessons from different weeks.](readme-assets/category-view.png) |

## Inside a lesson

Open a day to see the key takeaway alongside the practice steps. In **Define good before critiquing**, you give Claude the same booking screen twice. First ask for a general critique. On the second pass, ask whether the member can tell what happened, whether their booking still stands, and what to do next. Compare the answers and pick a finding you can test in the prototype.

![The open design lesson shows the key takeaway beside the practice instructions and the Roomline booking screen.](readme-assets/designer-lesson.png)

Use **Copy** to take a lesson prompt into Claude, or **Save** to keep it for later. Select a bracketed placeholder to fill in a detail such as your target user. Mark the day complete when you've checked your result. The library remembers your progress and lets you continue the weekly plan on your next visit.

## Make it yours

- **Appearance** lets you choose Light, Dark, or System to follow your device.
- **Program** sets how lessons open from **All lessons** in the library. Choose **Week** for the surrounding sequence or **Category** for related exercises. The weekly plan always opens by week.
- **Prompts** keeps the prompts you've saved and the placeholder values you reuse. Filter by track, copy one prompt, or use **Copy visible** to take the filtered set together.

![Appearance settings with Dark selected and Light and System available.](readme-assets/appearance.png)

![Prompt settings with saved prompts from two tracks, a track filter, and the Copy visible action.](readme-assets/saved-prompts.png)

Progress, saved prompts, placeholder values, and preferences are stored locally in the browser you use.
