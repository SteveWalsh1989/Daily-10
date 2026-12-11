import { mkdirSync, writeFileSync } from 'node:fs'

function writeEvidence(scenario, runComplete, attempts) {
  writeFileSync(
    `evidence/${scenario}.json`,
    JSON.stringify({ scenario, runComplete, attempts }, null, 2) + '\n',
  )
}

export default class EvidenceReporter {
  attemptsByScenario = new Map()
  hadRunnerError = false

  onBegin(_config, suite) {
    mkdirSync('evidence', { recursive: true })
    for (const project of suite.suites) {
      writeEvidence(project.title, false, [])
    }
  }

  onError() {
    this.hadRunnerError = true
  }

  onTestEnd(test, result) {
    const scenario = test.parent.project()?.name
    const observation = result.attachments.find(({ name }) => name === 'qa-observation')
    const fields = observation?.body ? JSON.parse(observation.body.toString()) : {}
    const attempts = this.attemptsByScenario.get(scenario) ?? []
    attempts.push({
      retry: result.retry,
      status: result.status,
      responseStatus: fields.responseStatus ?? null,
      preferenceAfterReload: fields.preferenceAfterReload ?? null,
    })
    this.attemptsByScenario.set(scenario, attempts)
  }

  onEnd(result) {
    const runComplete = !this.hadRunnerError && ['passed', 'failed'].includes(result.status)
    for (const [scenario, attempts] of this.attemptsByScenario) {
      writeEvidence(scenario, runComplete, attempts)
    }
  }
}
