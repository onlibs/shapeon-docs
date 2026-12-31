# Timer

A time that runs: a countdown, or a stopwatch.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Timer } from '@shapeon/react/timer'
import { useState } from 'react'

export function SendAgain() {
  const [waiting, setWaiting] = useState(true)
  return waiting ? (
    <p>
      Send the code again in{' '}
      <Timer countdown startMs={30_000} autoStart onComplete={() => setWaiting(false)} />
    </p>
  ) : (
    <Button onClick={() => setWaiting(true)}>Send the code again</Button>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Timer } from '@shapeon/vue/timer'
import { ref } from 'vue'

const waiting = ref(true)
</script>

<template>
  <p v-if="waiting">
    Send the code again in
    <Timer countdown :start-ms="30000" auto-start @complete="waiting = false" />
  </p>
  <Button v-else @click="waiting = true">Send the code again</Button>
</template>
```

## When to use

Use `Timer` for a time the user waits for or measures: when a code can be sent again, how long a test has left, a stopwatch. To show how much of a task is done, use [Progress](https://shapeon.onlibs.dev/components/progress).

## Examples

### Try the options

Choose up or down, the time at first, and how it runs, and copy the code: only what differs from the defaults is written. A countdown counts from the time at first to 0: from 0 it is done at once.

### A countdown

`countdown` counts down from `startMs` to `targetMs` (0 by default), in milliseconds. `onComplete` (React) or `complete` (Vue) comes as the timer shows its end, not a tick later.

### A stopwatch

Without `countdown` the time counts up from `startMs`; with `targetMs` it stops and completes there, without it it runs on.

### Starting it

`autoStart` runs it at once. Otherwise `start()` from the hook, or a start button, runs it. A new `startMs` resets the timer to it, and runs it only if it was running or `autoStart` is on.

### Buttons

`controls` adds buttons to start, pause, resume and reset it, named from the texts; each shows only while it would do something. Reset stops the timer at its start, also after a countdown has ended; Start at the end starts over. With the parts, `TimerActionTrigger` takes an `action`: `start`, `pause`, `resume`, `reset` or `restart`.

### Ticks

`interval` sets how often the time moves on: 1000 milliseconds by default; a new one counts from the next start. `onTick` (React) or `tick` (Vue) comes at each step with the time in milliseconds and in its parts.

### The parts it shows

Minutes and seconds, and hours and days when the timer can reach them: `01:02:03:04`. With the parts, `TimerItem` shows one `unit` and `TimerSeparator` the colon between two.

### A hidden tab

Browsers stop the frames of a tab that is not shown: the time stands still there and catches up when the tab is shown again, in one step with one `onTick`, and a countdown that ended meanwhile completes then. A deadline that counts, such as the end of a test, belongs to the server too.

### Limits

A time below zero, or that is not a number, is not taken; an interval that is not above zero is 1000. A countdown or a stopwatch with nothing to count shows its end and completes as soon as it runs.

## Accessibility

The time is one `timer` element. Screen readers do not read it out at each tick; they read it when they reach it, in the words of the texts: "2 minutes 5 seconds", "1 soat 1 daqiqa 1 soniya", "2 минуты 2 секунды". The colons are hidden from them. The buttons are plain buttons with their names.

## Styling

| Part | Element | States |
|---|---|---|
| `timer-root` | `<div>` | |
| `timer-area` | `<div>` | |
| `timer-item` | `<span>` | `data-type`: `days`, `hours`, `minutes`, `seconds` |
| `timer-separator` | `<span>` | |
| `timer-control` | `<div>` | |
| `timer-action-trigger` | `<button>` | `data-action`, `hidden` while it would do nothing |

The kit writes the digits with `font-variant-numeric: tabular-nums`, so the time keeps its width as it changes.

## API

### Timer

A whole timer in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onTick` | `(value: number, time: TimerTime) => void` | Called each time the time moves on, with the time in milliseconds and in its parts. |
| `onComplete` | `() => void` | Called when the timer reaches `targetMs`, as it shows it. |
| `countdown` | `boolean` | Counts down from `startMs` to `targetMs` (default 0). Without it, counts up. |
| `startMs` | `number` | The time at first, in milliseconds. Default 0. |
| `targetMs` | `number` | Where it stops and completes, in milliseconds. Default for a countdown 0; a stopwatch runs on without it. |
| `autoStart` | `boolean` | Runs at once, also when `startMs` changes. Without it, `start()` or a start button runs it. |
| `interval` | `number` | How often the time moves on, in milliseconds. Default 1000. |
| `id` | `string` | Id of the timer. |
| `api` | `UseTimerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `controls` | `boolean` | Buttons to start, pause, resume and reset it. Default false. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `countdown` | `boolean` | Counts down from `startMs` to `targetMs` (default 0). Without it, counts up. |
| `startMs` | `number` | The time at first, in milliseconds. Default 0. |
| `targetMs` | `number` | Where it stops and completes, in milliseconds. Default for a countdown 0; a stopwatch runs on without it. |
| `autoStart` | `boolean` | Runs at once, also when `startMs` changes. Without it, `start()` or a start button runs it. |
| `interval` | `number` | How often the time moves on, in milliseconds. Default 1000. |
| `id` | `string` | Id of the timer. |
| `api` | `UseTimerReturn \| TimerApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `controls` | `boolean` | Buttons to start, pause, resume and reset it. Default false. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### TimerRoot

React:

Holds the state. Renders a `<div>`; without children it shows the time.

| Prop | Type | Description |
|---|---|---|
| `onTick` | `(value: number, time: TimerTime) => void` | Called each time the time moves on, with the time in milliseconds and in its parts. |
| `onComplete` | `() => void` | Called when the timer reaches `targetMs`, as it shows it. |
| `countdown` | `boolean` | Counts down from `startMs` to `targetMs` (default 0). Without it, counts up. |
| `startMs` | `number` | The time at first, in milliseconds. Default 0. |
| `targetMs` | `number` | Where it stops and completes, in milliseconds. Default for a countdown 0; a stopwatch runs on without it. |
| `autoStart` | `boolean` | Runs at once, also when `startMs` changes. Without it, `start()` or a start button runs it. |
| `interval` | `number` | How often the time moves on, in milliseconds. Default 1000. |
| `id` | `string` | Id of the timer. |
| `api` | `UseTimerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>`; without a slot it shows the time.

| Prop | Type | Description |
|---|---|---|
| `countdown` | `boolean` | Counts down from `startMs` to `targetMs` (default 0). Without it, counts up. |
| `startMs` | `number` | The time at first, in milliseconds. Default 0. |
| `targetMs` | `number` | Where it stops and completes, in milliseconds. Default for a countdown 0; a stopwatch runs on without it. |
| `autoStart` | `boolean` | Runs at once, also when `startMs` changes. Without it, `start()` or a start button runs it. |
| `interval` | `number` | How often the time moves on, in milliseconds. Default 1000. |
| `id` | `string` | Id of the timer. |
| `api` | `UseTimerReturn \| TimerApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### TimerArea

React:

The time: one `timer` for screen readers. Without children it shows each part, with colons.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimerItem

React:

One part of the time; without children, with its leading zeros: "05".

| Prop | Type | Description |
|---|---|---|
| `unit` (required) | `TimerUnit` | Which part of the time. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimerSeparator

React:

Between two parts; without children, a colon.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimerControl

React:

Around the buttons.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimerActionTrigger

React:

A button that starts, pauses, resumes, resets or restarts; hidden while it would do nothing.

| Prop | Type | Description |
|---|---|---|
| `action` (required) | `TimerAction` | What the button does. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useTimer

React:

The timer without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `running` (required) | `boolean` | Whether the time runs. |
| `paused` (required) | `boolean` | Whether it was stopped with `pause()`, to go on with `resume()`. |
| `value` (required) | `number` | The time now, in milliseconds. |
| `time` (required) | `TimerTime` | The time now, in its parts. |
| `progress` (required) | `number` | How far it has come from the start to the target, from 0 to 1; 0 without a target. |
| `units` (required) | `TimerUnit[]` | The parts to show: minutes and seconds, and hours and days when the timer can reach them. Draw an item for each, with separators between. |
| `formatUnit` (required) | `(unit: TimerUnit) => string` | A part with its leading zeros: "05". |
| `start` (required) | `() => void` | Runs the timer from where it stands; from its start again once it has reached its end. |
| `pause` (required) | `() => void` | Stops it where it is, to go on with `resume()`. |
| `resume` (required) | `() => void` | Goes on after `pause()`. |
| `reset` (required) | `() => void` | Back to the start, standing still. |
| `restart` (required) | `() => void` | Back to the start, running. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getAreaProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the parts: the `timer` that screen readers hear as one. |
| `getItemProps` (required) | `(unit: TimerUnit) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getSeparatorProps` (required) | `() => HTMLAttributes<HTMLElement>` | The colon between two parts, hidden from screen readers. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the buttons. |
| `getActionTriggerProps` (required) | `(action: TimerAction) => HTMLAttributes<HTMLElement>` | A button that does `action`; hidden while it would do nothing. |

Vue:

The timer without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `running` (required) | `boolean` | Whether the time runs. |
| `paused` (required) | `boolean` | Whether it was stopped with `pause()`, to go on with `resume()`. |
| `value` (required) | `number` | The time now, in milliseconds. |
| `time` (required) | `TimerTime` | The time now, in its parts. |
| `progress` (required) | `number` | How far it has come from the start to the target, from 0 to 1; 0 without a target. |
| `units` (required) | `TimerUnit[]` | The parts to show: minutes and seconds, and hours and days when the timer can reach them. Draw an item for each, with separators between. |
| `formatUnit` (required) | `(unit: TimerUnit) => string` | A part with its leading zeros: "05". |
| `start` (required) | `() => void` | Runs the timer from where it stands; from its start again once it has reached its end. |
| `pause` (required) | `() => void` | Stops it where it is, to go on with `resume()`. |
| `resume` (required) | `() => void` | Goes on after `pause()`. |
| `reset` (required) | `() => void` | Back to the start, standing still. |
| `restart` (required) | `() => void` | Back to the start, running. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getAreaProps` (required) | `() => HTMLAttributes` | Around the parts: the `timer` that screen readers hear as one. |
| `getItemProps` (required) | `(unit: TimerUnit) => HTMLAttributes` | Attributes for your item element. |
| `getSeparatorProps` (required) | `() => HTMLAttributes` | The colon between two parts, hidden from screen readers. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the buttons. |
| `getActionTriggerProps` (required) | `(action: TimerAction) => HTMLAttributes` | A button that does `action`; hidden while it would do nothing. |
