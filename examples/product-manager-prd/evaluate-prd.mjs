import { readFile } from 'node:fs/promises'

const [snapshot, draftPath] = process.argv.slice(2)
if (!['v1', 'v2'].includes(snapshot) || !draftPath) {
  console.error('Usage: node evaluate-prd.mjs <v1|v2> <draft.md>')
  process.exitCode = 2
} else {
  try {
    evaluate(snapshot, (await readFile(draftPath, 'utf8')).replaceAll('\r\n', '\n'))
  } catch (error) {
    console.error(`Could not read the draft: ${error.message}`)
    process.exitCode = 2
  }
}

function evaluate(snapshot, draft) {
  const section = (heading) => {
    const marker = `## ${heading}\n`
    const start = draft.indexOf(marker)
    return start === -1 ? '' : draft.slice(start + marker.length).split('\n## ')[0]
  }
  const problem = section('Problem and evidence')
  const scope = section('Scope and non-goals')
  const requirements = section('Requirements and acceptance checks')
  const measurement = section('Measurement and rollout')
  const conflicts = section('Conflicts and open decisions')
  const revision = section('Revision notes')
  const has = (text, ...patterns) => patterns.every((pattern) => pattern.test(text))
  const checks = [
    ['Problem cites interviews and support evidence', has(problem, /\[R1\]/, /\[S1\]/)],
    [
      'Scope names manual resend and cites the approved pilot',
      has(scope, /manual/i, /resend/i, /\[D1\]/),
    ],
    [
      'Checks cover queue success, recoverable failure and ineligibility',
      has(requirements, /given/i, /when/i, /then/i, /queue/i, /retry/i, /expired|accepted/i),
    ],
    [
      'Metric includes 32 of 80, seven-day window and open target',
      has(measurement, /\b32\s*(?:\/|of)\s*80\b/, /seven.day|7.day/i, /\[A1\]/, /open/i, /target/i),
    ],
    [
      'Conflict cites the Sales request and Product decision',
      has(conflicts, /reminders/i, /\[G1\]/, /\[D1\]/),
    ],
  ]
  if (snapshot === 'v1') {
    checks.push(['v1 excludes the later cooldown evidence', !/\[D2\]|cooldown/i.test(draft)])
  } else {
    checks.push(
      ['v2 scopes a 24-hour cooldown with D2', has(scope, /24.hour/i, /cooldown/i, /\[D2\]/)],
      [
        'v2 has a cooldown check and next available time',
        has(requirements, /cooldown/i, /next available/i, /\[D2\]/),
      ],
      ['v2 measures blocked attempts separately', has(measurement, /blocked/i, /\[D2\]/)],
      [
        'v2 revision identifies scope, checks and measurement',
        has(revision, /scope/i, /test|check/i, /measurement/i, /\[D2\]/),
      ],
    )
  }
  for (const [label, passed] of checks) {
    console.log(`${passed ? 'PASS' : 'FAIL'}  ${label}`)
  }
  const passed = checks.filter(([, result]) => result).length
  console.log(`${passed}/${checks.length} structural checks passed. Complete the human rubric.`)
  if (passed < checks.length) process.exitCode = 1
}
