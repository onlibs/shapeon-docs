# TimeInput

A time of day typed in its parts, with a list of times to choose from.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { TimeInput } from '@shapeon/react/time-input'
import { useState } from 'react'

export function Opening() {
  const [time, setTime] = useState<string | null>('09:00')
  return (
    <div>
      <Field label="Opens at">
        <TimeInput
          name="opens"
          step={15}
          min="06:00"
          max="22:00"
          list
          clearable
          value={time}
          onValueChange={setTime}
        />
      </Field>
      <output>value: {JSON.stringify(time)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { TimeInput } from '@shapeon/vue/time-input'
import { ref } from 'vue'

const time = ref<string | null>('09:00')
</script>

<template>
  <div>
    <Field label="Opens at">
      <TimeInput v-model="time" name="opens" :step="15" min="06:00" max="22:00" list clearable />
    </Field>
    <output>value: {{ JSON.stringify(time) }}</output>
  </div>
</template>
```

## When to use

Use `TimeInput` for a time of day: opening hours, a delivery slot, an alarm. For a day, use [DatePicker](https://shapeon.onlibs.dev/components/date-picker); for a day and a time, put the two [side by side](#a-day-and-a-time). For a number of minutes, use [NumberInput](https://shapeon.onlibs.dev/components/number-input).

## Examples

### Try the options

Choose the clock, the seconds, a list of times and its step, and copy the code: only what differs from the defaults is written.

### The value

The value is the time as `'14:30'`, with the hours from `00` to `23`, or `null` for none. With `seconds` it has a third part: `'14:30:05'`. It has no day and no time zone, so it can go to a server as it is. The form gets the same text through a hidden input under `name`; never the text on screen.

### Typing a time

The input shows the clock of `locale` (default: the provider's, else `en-US`). In English it has 12 hours and a day period, `02:30 PM`; in Uzbek and Russian it has 24 hours, `14:30`. `hourCycle` sets `12` or `24` for one input.

While you type, the input keeps the shape of a time:

- Only digits go in. The sign between the parts comes by itself: `1430` is `14:30`.
- A first digit that no second digit can follow goes in with its zero: `7` is `07:`.
- A second digit that makes no hour or minute (`25`, `61`) is not taken.
- A sign typed after one digit closes that part: `9:` is `09:`.
- Each part keeps its place. A digit deleted in the middle leaves a gap to type into, and a digit typed into a full part takes the place of the next one.

Pasted text is read loosely: `9:5`, `0930`, `9.30` and `2:30 pm` are all times.

On a 12-hour clock, the period comes once the time is whole: `AM` by default, and typing `a` or `p` changes it. A time on a 24-hour clock is read too: `1830` is `06:30 PM`. Backspace at the end takes the period and the digit before it.

In Uzbek, from `ShapeonProvider` with `uz`, the clock has 24 hours and the buttons have Uzbek names.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { ShapeonProvider, uz } from '@shapeon/react/texts'
import { TimeInput } from '@shapeon/react/time-input'

export function DeliveryTimeInUzbek() {
  return (
    <ShapeonProvider texts={uz}>
      <Field label="Yetkazish vaqti">
        <TimeInput name="time" defaultValue="14:30" step={30} list />
      </Field>
    </ShapeonProvider>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { ShapeonProvider, uz } from '@shapeon/vue/texts'
import { TimeInput } from '@shapeon/vue/time-input'
</script>

<template>
  <ShapeonProvider :texts="uz">
    <Field label="Yetkazish vaqti">
      <TimeInput name="time" default-value="14:30" :step="30" list />
    </Field>
  </ShapeonProvider>
</template>
```

A whole time that can be chosen becomes the value as soon as it is typed. Nothing is guessed when typing is over, as focus leaves the input or on Enter:

- An empty input makes the value `null`.
- A time before `min` or after `max` is not moved to the nearest one that can be chosen. Its text stays, and the input is marked `aria-invalid`, as soon as the time is whole: no more typing makes it one that can be chosen. The form does not go until the text is mended, and the browser gives the reason from the texts (`This time cannot be chosen`).
- A part of a time (`14:`) or other text makes the value `null`. It is marked the same way, with its own reason (`Enter the whole time`).

Typing again, a time from the list, the clear button or a new value from the app takes the mark off.

### The arrow keys

↑ and ↓ move the part at the caret: the hours, the minutes, the seconds or the period. The minutes move by `step` and onto its multiples, so with a step of 15 minutes `09:05` goes up to `09:15`. They go round the hour without changing it, and the hours go round the day (or the half day on a 12-hour clock). In an empty input the first press gives `min`, or `00:00`; a part of a time is left as it is, to be typed on.

### The list

`list` adds a button with a clock, and a list of times under the input: every `step` minutes (every 30 minutes with no step), within `min` and `max`. The list opens on the time of the value, or the next one after it. The focus stays in the input, so typing goes on while the list is open.

`times` gives the list its own times instead, in their order. Times outside `min` and `max` are left out.

```tsx [React]
<TimeInput step={15} min="09:00" max="18:00" list />
<TimeInput list times={['08:00', '12:00', '16:00']} />
```

```vue [Vue]
<TimeInput :step="15" min="09:00" max="18:00" list />
<TimeInput list :times="['08:00', '12:00', '16:00']" />
```

To draw the times your own way, build the input from its parts. `TimeInputContent` without children shows every time of the list. With children, give one `TimeInputItem` for each time of `times`: the keys move over those times. An item with a time outside `min` and `max`, or with no time, is marked `data-disabled` and is never taken.

```tsx [React]
<TimeInputRoot name="shift" list times={shifts}>
  <TimeInputControl>
    <TimeInputInput />
    <TimeInputClearTrigger />
    <TimeInputTrigger />
  </TimeInputControl>
  <TimeInputContent>
    {shifts.map((time) => (
      <TimeInputItem key={time} time={time}>
        Shift at {time}
      </TimeInputItem>
    ))}
  </TimeInputContent>
</TimeInputRoot>
```

```vue [Vue]
<TimeInputRoot name="shift" list :times="shifts">
  <TimeInputControl>
    <TimeInputInput />
    <TimeInputClearTrigger />
    <TimeInputTrigger />
  </TimeInputControl>
  <TimeInputContent>
    <TimeInputItem v-for="time in shifts" :key="time" :time="time">
      Shift at {{ time }}
    </TimeInputItem>
  </TimeInputContent>
</TimeInputRoot>
```

The list's position works as in [Select](https://shapeon.onlibs.dev/components/select#position-of-the-list): `placement` and `offset`.

### Clearing the value

`clearable` shows a button that empties the input while it holds a time, or a text that was not taken. The focus stays in the input. A disabled or read-only input shows no button.

### A day and a time

A moment is a day and a time, so put a `DatePicker` and a `TimeInput` side by side, and join their values. The time zone is the app's to choose. Here the moment is read in the reader's own time zone, and sent as ISO text in UTC.

```tsx [React]
export function Meeting() {
  const [day, setDay] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const moment = day && time ? new Date(`${day}T${time}`).toISOString() : null
  return (
    <div className="row">
      <DatePicker label="Day" value={day} onValueChange={setDay} />
      <Field label="Time">
        <TimeInput value={time} onValueChange={setTime} step={15} list />
      </Field>
    </div>
  )
}
```

```vue [Vue]
<script setup lang="ts">
const day = ref<string | null>(null)
const time = ref<string | null>(null)
const moment = computed(() =>
  day.value && time.value ? new Date(`${day.value}T${time.value}`).toISOString() : null,
)
</script>

<template>
  <div class="row">
    <DatePicker v-model="day" label="Day" />
    <Field label="Time">
      <TimeInput v-model="time" :step="15" list />
    </Field>
  </div>
</template>
```

### In a form

`required` stops the form until a time is typed. A form reset returns to `defaultValue`, or to the first value of a controlled input. If your change handler refuses a time, the input shows the app's time again: at once for a whole time or an emptied input, and for a part of a time when typing is over. `TimeInput` is written as its input, so it takes its name from a `Field`; outside one, give it an `aria-label`.

## Accessibility

In the input:

| Key | Does |
|---|---|
| ↑, ↓ | Moves the part at the caret, and selects it. |
| Enter | Reads the typed time. |
| Alt + ↓ | Opens the list, as on the browser's own inputs. |

While the list is open:

| Key | Does |
|---|---|
| ↑, ↓ | Moves to the time before or after. |
| Home, End | The first or last time. |
| Enter | Chooses the time. |
| Esc | Closes the list. |

With `list`, the input is a `combobox`, and the list is a `listbox` named `Times` whose time under the keys is the input's `aria-activedescendant`. The buttons are named `Show times` and `Clear`, or in the language of [`ShapeonProvider`](https://shapeon.onlibs.dev/guide/texts). The keyboard on a phone shows digits for a 24-hour clock, and letters too for a 12-hour one, for the period.

## Styling

| Part | Element | States |
|---|---|---|
| `time-input-root` | `<div>` | `data-state="open"` / `"closed"`, `data-disabled`, `data-readonly`, `data-invalid` |
| `time-input-control` | `<div>`, around the input and the buttons | `data-disabled`, `data-invalid` |
| `time-input-input` | `<input>` | `data-invalid`; `aria-invalid` while its typed time is not taken |
| `time-input-clear-trigger` | `<button>`, with `clearable` | `hidden` while there is nothing to empty, and in a disabled or read-only input |
| `time-input-trigger` | `<button>`, with `list` | `data-state`; `hidden` without `list`. Empty, the kit draws a clock. |
| `time-input-positioner` | `<div>` | |
| `time-input-content` | `<div>`, the list | `data-state`, `data-placement` |
| `time-input-item` | `<div>`, one time | `data-state="checked"` / `"unchecked"`, `data-highlighted`, `data-value`; `data-disabled` for a time that cannot be chosen |

## API

### TimeInput

React:

A whole time input in one element, written as its input: every other attribute goes to the `<input>`. Its name comes from a `Field`; outside one, give it an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: IsoTime \| null) => void` | Called with the time, as `14:30`, or `null` when there is none. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `value` | `string \| null` | The time, as `14:30`; `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | The time at first, when `value` is not set. A form reset returns to it. |
| `min` | `string` | The earliest time that can be chosen, as `09:00`. An earlier one typed stays, marked wrong. |
| `max` | `string` | The latest time that can be chosen, as `18:00`. A later one typed stays, marked wrong. |
| `step` | `number` | Minutes the arrow keys move the minutes by, and between the times of the list. Default 1 (the list: 30). |
| `seconds` | `boolean` | Seconds as a third part. The value is then `14:30:05`. |
| `hourCycle` | `12 \| 24` | A 12-hour clock with its day period, or a 24-hour one. Default: that of `locale`. |
| `locale` | `string` | The language of the clock and its words. Default: the provider's, else `en-US`. |
| `placeholder` | `string` | Shown while the input is empty. Default `--:--`. |
| `list` | `boolean` | A list of times under the input to choose from, every `step` minutes (30 with no step). |
| `times` | `readonly string[]` | The times of the list instead, as `08:00`, in their order. Ones outside `min` and `max` are left out. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Where the list stands. Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `clearable` | `boolean` | A button that empties the time. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseTimeInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputRoot

React:

Holds the state. Renders a `<div>` around the parts, and the hidden input of a form.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: IsoTime \| null) => void` | Called with the time, as `14:30`, or `null` when there is none. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `value` | `string \| null` | The time, as `14:30`; `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | The time at first, when `value` is not set. A form reset returns to it. |
| `min` | `string` | The earliest time that can be chosen, as `09:00`. An earlier one typed stays, marked wrong. |
| `max` | `string` | The latest time that can be chosen, as `18:00`. A later one typed stays, marked wrong. |
| `step` | `number` | Minutes the arrow keys move the minutes by, and between the times of the list. Default 1 (the list: 30). |
| `seconds` | `boolean` | Seconds as a third part. The value is then `14:30:05`. |
| `hourCycle` | `12 \| 24` | A 12-hour clock with its day period, or a 24-hour one. Default: that of `locale`. |
| `locale` | `string` | The language of the clock and its words. Default: the provider's, else `en-US`. |
| `placeholder` | `string` | Shown while the input is empty. Default `--:--`. |
| `list` | `boolean` | A list of times under the input to choose from, every `step` minutes (30 with no step). |
| `times` | `readonly string[]` | The times of the list instead, as `08:00`, in their order. Ones outside `min` and `max` are left out. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Where the list stands. Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `clearable` | `boolean` | A button that empties the time. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseTimeInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputControl

React:

Around the input and its buttons; the list stands by it.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputInput

React:

The input. Its text keeps the shape of a time while it is typed.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputTrigger

React:

Opens the list. Only with `list`. Empty, the kit draws a clock.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputClearTrigger

React:

Empties the time. Only with `clearable`, while there is something to empty.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputContent

React:

The list. On the page only while it is open. Without children it shows every time.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TimeInputItem

React:

A time of the list. Without children it shows the time in the shape of the input.

| Prop | Type | Description |
|---|---|---|
| `time` (required) | `string` | The time it stands for, as `14:30`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useTimeInput

React:

The time input without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string \| null` | The time, as `14:30`; `null` for none. |
| `text` (required) | `string` | The text of the time, as the input shows it: `14:30`, or `02:30 PM`. |
| `open` (required) | `boolean` | Whether the list is open. |
| `invalid` (required) | `boolean` | Whether the input holds a text that is no time that can be chosen. |
| `times` (required) | `string[]` | The times of the list. |
| `format` (required) | `(time: IsoTime) => string` | The text of a time in the shape of the input. |
| `setValue` (required) | `(value: IsoTime \| null) => void` | Sets the time, `null` for none; a time that cannot be chosen is not taken. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `clear` (required) | `() => void` | Empties the time. |
| `focus` (required) | `() => void` | Moves the focus into the input. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your control element. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getItemProps` (required) | `(time: IsoTime) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | The hidden input that sends the time with a form, as `14:30`. |

Vue:

The time input without components: bind the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string \| null` | The time, as `14:30`; `null` for none. |
| `text` (required) | `string` | The text of the time, as the input shows it: `14:30`, or `02:30 PM`. |
| `open` (required) | `boolean` | Whether the list is open. |
| `invalid` (required) | `boolean` | Whether the input holds a text that is no time that can be chosen. |
| `times` (required) | `string[]` | The times of the list. |
| `format` (required) | `(time: IsoTime) => string` | The text of a time in the shape of the input. |
| `setValue` (required) | `(value: IsoTime \| null) => void` | Sets the time, `null` for none; a time that cannot be chosen is not taken. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `clear` (required) | `() => void` | Empties the time. |
| `focus` (required) | `() => void` | Moves the focus into the input. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Attributes for your control element. |
| `getInputProps` (required) | `() => HTMLAttributes` | Attributes for your input element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getItemProps` (required) | `(time: IsoTime) => HTMLAttributes` | Attributes for your item element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes` | The hidden input that sends the time with a form, as `14:30`. |
