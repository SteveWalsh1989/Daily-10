const isRecovery = new URLSearchParams(location.search).get('version') === 'recovery'

const view = {
  page: document.querySelector('#page-title'),
  description: document.querySelector('#page-description'),
  panel: document.querySelector('#panel-title'),
  panelDescription: document.querySelector('#panel-description'),
  status: document.querySelector('#status'),
  currentTime: document.querySelector('#current-time'),
  form: document.querySelector('#booking-form'),
  group: document.querySelector('#slots'),
  save: document.querySelector('#save'),
  leave: document.querySelector('#leave'),
  actions: document.querySelector('#end-actions'),
  restart: document.querySelector('#restart'),
}

const times = {
  '11:00': '11:00–12:00',
  '13:00': '13:00–14:00',
  '15:00': '15:00–16:00',
}

document
  .querySelector(isRecovery ? '#recovery-link' : '#baseline-link')
  .setAttribute('aria-current', 'page')
view.restart.href = isRecovery ? '?version=recovery' : 'index.html'

function showStatus(kind, title, detail) {
  view.status.dataset.kind = kind
  view.status.hidden = false
  const heading = document.createElement('span')
  heading.className = 'status-title'
  heading.textContent = title
  view.status.replaceChildren(heading, detail)
}

function finish(title, summary, outcome, detail) {
  view.page.textContent = title
  view.description.textContent = summary
  view.panel.textContent = 'Booking summary'
  view.panelDescription.textContent = 'Friday 18 December · UK time'
  view.form.hidden = true
  view.actions.hidden = false
  showStatus('success', outcome, detail)
  view.page.focus()
}

function showConflict(slot) {
  slot.checked = false
  slot.disabled = true
  slot.closest('.slot').querySelector('.slot-status').textContent = 'Taken'
  view.save.disabled = true

  if (isRecovery) {
    showStatus(
      'error',
      'The 13:00 slot was just taken.',
      'Your original 10:00 booking is still confirmed. Choose another available time below.',
    )
    view.form.querySelector('input:not(:disabled)').focus()
    return
  }

  showStatus('error', 'Something went wrong', 'Please try again later.')
  view.group.disabled = true
  for (const available of view.form.querySelectorAll('input:not(:disabled)')) {
    if (available === slot) continue
    available.closest('.slot').hidden = true
  }
  view.leave.focus()
}

view.form.addEventListener('change', () => {
  view.save.disabled = false
})

view.form.addEventListener('submit', (event) => {
  event.preventDefault()
  const slot = view.form.querySelector('input:checked')
  if (!slot) return
  if (slot.value === '13:00') {
    showConflict(slot)
    return
  }

  const time = times[slot.value]
  view.currentTime.textContent = `Fri 18 Dec, ${time}`
  finish(
    'Booking updated',
    'Your Studio B session has a new time.',
    'New time confirmed',
    `Studio B · Friday 18 December · ${time}`,
  )
})

view.leave.addEventListener('click', () => {
  finish(
    'Change cancelled',
    'Your Studio B session is unchanged.',
    'Original time confirmed',
    'Studio B · Friday 18 December · 10:00–11:00',
  )
})
