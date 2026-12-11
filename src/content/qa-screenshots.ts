export const qaScreenshots = {
  'qa/fixture-baseline': {
    src: '/screenshots/qa/fixture-baseline.png',
    alt: 'The QA verifier passes all four fixture classifications and both draft checks.',
    caption:
      'The fixture baseline checks every outcome and confirms the rubric catches the overconfident draft.',
    width: 1528,
    height: 315,
    displayWidth: 720,
  },
  'qa/browser-projects': {
    src: '/screenshots/qa/browser-projects.png',
    alt: 'Playwright lists one preferences test in each of the pass, regression, flaky and inconclusive projects.',
    caption: 'The list command confirms discovery before you run Chromium.',
    width: 1528,
    height: 315,
    displayWidth: 720,
  },
  'qa/preferences-saved': {
    src: '/screenshots/qa/preferences-saved.png',
    alt: 'The practice form shows Weekly activity summary checked and the status Preferences saved.',
    caption:
      'The confirmation marks the end of Save. Reload next and check whether the setting persisted.',
    width: 1520,
    height: 780,
    displayWidth: 720,
  },
  'qa/preferences-error': {
    src: '/screenshots/qa/preferences-error.png',
    alt: 'The practice form shows the checked setting and the message Could not save preferences. Try again.',
    caption:
      'The first flaky attempt leaves the chosen value visible and tells the user the save failed.',
    width: 1520,
    height: 780,
    displayWidth: 720,
  },
  'qa/regression-trace': {
    src: '/screenshots/qa/regression-trace.png',
    alt: 'Playwright Trace Viewer lists the Save and reload steps with the failed checkbox assertion selected.',
    caption:
      'Select the failed assertion and compare the unchecked checkbox after reload with the earlier Save confirmation.',
    width: 2120,
    height: 1280,
    displayWidth: 720,
  },
  'qa/flaky-attempts': {
    src: '/screenshots/qa/flaky-attempts.png',
    alt: 'The bot reports flaky. A1 failed with HTTP 503 and an unchecked preference, while A2 passed with HTTP 200 and a checked preference.',
    caption: 'A passing retry and an initial failure are both part of the evidence.',
    width: 1528,
    height: 315,
    displayWidth: 720,
  },
  'qa/keyboard-focus': {
    src: '/screenshots/qa/keyboard-focus.png',
    alt: 'A prominent focus outline surrounds the Save preferences button after keyboard navigation.',
    caption: 'Check the focus position as you tab from the checkbox to Save.',
    width: 1520,
    height: 780,
    displayWidth: 720,
  },
  'qa/api-response-comparison': {
    src: '/screenshots/qa/api-response-comparison.png',
    alt: 'Two Save requests send weeklySummary true. The pass response returns true and the regression response returns false.',
    caption:
      'Comparing response bodies isolates the wrong value before browser storage or rendering enters the flow.',
    width: 1528,
    height: 315,
    displayWidth: 720,
  },
  'qa/draft-evaluation': {
    src: '/screenshots/qa/draft-evaluation.png',
    alt: 'The grounded draft passes three rubric checks. The overconfident draft fails its outcome and evidence-ID checks.',
    caption:
      'Compare the two mechanical results and check each draft’s factual claims against the actual attempt rows.',
    width: 1528,
    height: 537,
    displayWidth: 720,
  },
  'qa/regression-report': {
    src: '/screenshots/qa/regression-report.png',
    alt: 'The regression report shows HTTP 200 and an unchecked preference after reload on both attempts.',
    caption: 'The report makes the repeated mismatch visible beside the acceptance criterion.',
    width: 1528,
    height: 315,
    displayWidth: 720,
  },
} as const
