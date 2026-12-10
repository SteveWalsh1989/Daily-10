<script setup lang="ts">
import { computed, ref } from 'vue'
import { countOpenTasks, describeOpenCount, type Task } from './task-count'

const tasks = ref<Task[]>([
  { id: 1, title: 'Review the acceptance criteria', status: 'open' },
  { id: 2, title: 'Check the release notes', status: 'archived' },
  { id: 3, title: 'Draft the test plan', status: 'done' },
])

const summary = computed(() => describeOpenCount(countOpenTasks(tasks.value)))

function archive(task: Task): void {
  task.status = 'archived'
}
</script>

<template>
  <main>
    <h1>Practice task list</h1>
    <p aria-live="polite">{{ summary }}</p>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.title }} ({{ task.status }})
        <button v-if="task.status === 'open'" type="button" @click="archive(task)">Archive</button>
      </li>
    </ul>
  </main>
</template>
