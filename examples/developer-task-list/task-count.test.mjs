import assert from 'node:assert/strict'
import { test } from 'node:test'
import { countOpenTasks, describeOpenCount } from './task-count.ts'

test('counts open tasks and excludes completed tasks', () => {
  const tasks = [
    { id: 1, title: 'Open the checklist', status: 'open' },
    { id: 2, title: 'File the report', status: 'done' },
  ]

  assert.equal(countOpenTasks(tasks), 1)
})

test('describes a count of two open tasks', () => {
  assert.equal(describeOpenCount(2), '2 open tasks')
})
