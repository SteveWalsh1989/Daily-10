<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipRoot, TooltipTrigger } from 'reka-ui'

interface Props {
  text: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  sideOffset?: number
}

const props = withDefaults(defineProps<Props>(), {
  side: 'bottom',
  sideOffset: 6,
})
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child>
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        :side="props.side"
        :side-offset="props.sideOffset"
        class="border-border bg-surface-2 text-fg data-[state=delayed-open]:animate-popover-in data-[state=instant-open]:animate-popover-in data-[state=closed]:animate-popover-out z-50 max-w-xs rounded-md border px-2 py-1 text-xs shadow-md"
      >
        {{ props.text }}
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
