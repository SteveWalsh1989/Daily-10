import { mkdirSync, writeFileSync } from 'node:fs'

export default class EvidenceReporter {
  attemptsByScenario = new Map()
  hadRunnerError = false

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
    mkdirSync('evidence', { recursive: true })
    const runComplete = !this.hadRunnerError && ['passed', 'failed'].includes(result.status)
    for (const [scenario, attempts] of this.attemptsByScenario) {
      writeFileSync(
        `evidence/${scenario}.json`,
        JSON.stringify({ scenario, runComplete, attempts }, null, 2) + '\n',
      )
    }
  }
}
