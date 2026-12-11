const cooldownHours = 24
const practiceTime = Date.UTC(2026, 3, 8, 9)
const scenario = document.querySelector('#scenario')
const statusMessage = document.querySelector('[role="status"]')
const eventLog = document.querySelector('#events')
let nextResendTime = null

function recordAttempt(eventName, message) {
  const entry = document.createElement('li')
  entry.textContent = eventName
  eventLog.append(entry)
  statusMessage.textContent = message
}

document.querySelector('#resend').addEventListener('click', () => {
  if (scenario.value === 'accepted') {
    recordAttempt('resend_ineligible', window.resendMessages.ineligible)
  } else if (nextResendTime !== null && practiceTime < nextResendTime) {
    const availableAt = new Date(nextResendTime).toISOString()
    recordAttempt('resend_blocked', `${window.resendMessages.blocked} ${availableAt}.`)
  } else if (scenario.value === 'failed') {
    recordAttempt('resend_failed', window.resendMessages.failed)
  } else {
    nextResendTime = practiceTime + cooldownHours * 60 * 60 * 1000
    recordAttempt('resend_queued', window.resendMessages.queued)
  }
})
