# DatePicker

Choose a day by typing it or from a calendar. `DateRangePicker` chooses a range of days.

React:

```tsx
import { DatePicker } from '@shapeon/react/date-picker'
import { useState } from 'react'

export function Delivery() {
  const [day, setDay] = useState<string | null>('2026-12-18')
  return (
    <div>
      <DatePicker
        label="Delivery"
        name="delivery"
        min="2026-01-01"
        max="2027-12-31"
        value={day}
        onValueChange={setDay}
      />
      <output>value: {JSON.stringify(day)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DatePicker } from '@shapeon/vue/date-picker'
import { ref } from 'vue'

const day = ref<string | null>('2026-12-18')
</script>

<template>
  <div>
    <DatePicker v-model="day" label="Delivery" name="delivery" min="2026-01-01" max="2027-12-31" />
    <output>value: {{ JSON.stringify(day) }}</output>
  </div>
</template>
```

## When to use

Use `DatePicker` for a day near today, or one that people pick by looking at a calendar: a delivery, a booking, a deadline. For a day that people know by heart, such as a birthday, the calendar is not needed, but typing still works: the input takes the whole date.

## Examples

### Try the options

Choose the shape of a date, the first day of a week and how the calendar opens, and copy the code: only what differs from the defaults is written. Uzbek and Russian come with the texts of the language, which carry their own months and days: see [Dates in every browser](https://shapeon.onlibs.dev/guide/texts#dates-in-every-browser).

### The value

The value is an ISO date, `'2026-12-18'`, or `null` for none. It has no time and no time zone, so it is the same day in every country, and it can go to a server as it is. The form gets the same text through a hidden input under `name`; never the text on screen.

### Typing a date

The input shows the day in the order of `locale` (default `en-US`, `12/18/2026`), in the Gregorian calendar with Latin digits. In Uzbek and Russian it is `18.12.2026`, the same in every browser (see [Texts and languages](https://shapeon.onlibs.dev/guide/texts#dates-in-every-browser)). While you type, the input keeps the shape of a date: only digits go in, the signs between the parts come by themselves (`12182026` is `12/18/2026`), and nothing goes past the year. Each part keeps its place: a digit deleted in the middle leaves a gap to type into, and a digit typed into a full part takes the place of the next one. A month and a day stay real while you type: `7` goes in as `07/`, and a second digit that makes no month or day (`13`, `32`, `00`, or `31` in April) is not taken. A sign typed after one digit closes that part, so `1/5/2026` is `01/05/2026`, also when pasted; pasted ISO text such as `2026-12-18` becomes the text of its day.

In Uzbek, from `ShapeonProvider` with `uz`, the day comes first and the signs are dots: `18.12.2026`, with the calendar in Uzbek too.

React:

```tsx
import { DatePicker } from '@shapeon/react/date-picker'
import { ShapeonProvider, uz } from '@shapeon/react/texts'

export function DeliveryInUzbek() {
  return (
    <ShapeonProvider texts={uz}>
      <DatePicker label="Yetkazish sanasi" name="delivery" defaultValue="2026-12-18" />
    </ShapeonProvider>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DatePicker } from '@shapeon/vue/date-picker'
import { ShapeonProvider, uz } from '@shapeon/vue/texts'
</script>

<template>
  <ShapeonProvider :texts="uz">
    <DatePicker label="Yetkazish sanasi" name="delivery" default-value="2026-12-18" />
  </ShapeonProvider>
</template>
```

Typed text is read when focus leaves the input or on Enter: the day, month and four-digit year in the order of `locale`, or an ISO date. Read strictly, nothing is guessed:

- a real day becomes the value;
- a real day that cannot be chosen (before `min`, after `max`, or unavailable) is not taken, nor moved to the nearest one that can be: its text stays, the input is marked `aria-invalid`, and the form does not go until the text is mended, with the reason from the texts (`This day cannot be chosen`). Typing again, a pick in the calendar or a new value from the app takes the mark off;
- an empty input makes the value `null`;
- a day that does not exist (`02/31/2026`), a part of a date (`12/18`) or other text puts back the text of the old value.

### Your own format

`format` sets the shape of the text: `dd`, `mm` and `yyyy` once each, in any order, with any signs between them. Typing, the placeholder and the reading of typed text follow it. The value and the form stay ISO.

```tsx [React]
<DatePicker label="Delivery" format="dd/mm/yyyy" />     {/* 18/12/2026 */}
<DatePicker label="Delivery" format="yyyy-mm-dd" />     {/* 2026-12-18 */}
<DatePicker label="Delivery" format="dd | mm | yyyy" /> {/* 18 | 12 | 2026 */}
```

```vue [Vue]
<DatePicker label="Delivery" format="dd/mm/yyyy" />     <!-- 18/12/2026 -->
<DatePicker label="Delivery" format="yyyy-mm-dd" />     <!-- 2026-12-18 -->
<DatePicker label="Delivery" format="dd | mm | yyyy" /> <!-- 18 | 12 | 2026 -->
```

A format without its three parts is no format: development says so in the console, and the shape of `locale` stays.

### Limits

`min` and `max` are ISO dates. `isDateUnavailable` gets each day as an ISO date and returns `true` for one that cannot be chosen, such as a holiday. Such days are marked in the calendar and cannot be picked.

```tsx [React]
<DatePicker min="2026-01-01" isDateUnavailable={(day) => holidays.includes(day)} />
```

```vue [Vue]
<DatePicker min="2026-01-01" :is-date-unavailable="(day) => holidays.includes(day)" />
```

### A range

`DateRangePicker` has two inputs, and a value `{ start, end }` or `null`. The first click in the calendar is the start, the second the end; an end before the start swaps them. A range closed with only its start chosen leaves the value as it was: half a range is never sent. The form gets the days under `startName` and `endName`.

`maxDays` is the longest range, with both ends counted: `7` lets a week be chosen. Once the first day is picked in the calendar, the days a week or more away from it cannot be the end. A longer typed range is not taken, as a day that cannot be chosen: its text stays, marked, with the reason (`The range can be 7 days at most`). It limits what the user picks; a value from the app is not checked.

```tsx [React]
<DateRangePicker label="Report" maxDays={31} />
```

```vue [Vue]
<DateRangePicker label="Report" :max-days="31" />
```

React:

```tsx
import { type DateRange, DateRangePicker } from '@shapeon/react/date-picker'
import { useState } from 'react'

export function Stay() {
  const [stay, setStay] = useState<DateRange | null>(null)
  return (
    <div>
      <DateRangePicker
        label="Stay"
        startName="from"
        endName="to"
        startOfWeek={1}
        value={stay}
        onValueChange={setStay}
      />
      <output>value: {JSON.stringify(stay)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { type DateRange, DateRangePicker } from '@shapeon/vue/date-picker'
import { ref } from 'vue'

const stay = ref<DateRange | null>(null)
</script>

<template>
  <div>
    <DateRangePicker v-model="stay" label="Stay" start-name="from" end-name="to" :start-of-week="1" />
    <output>value: {{ JSON.stringify(stay) }}</output>
  </div>
</template>
```

### Clearing the value

`clearable` shows a button that empties the value, while there is one: a day, a range, or half a range picked in the calendar. It sits before the button that opens the calendar, and is named by `clearLabel` (default: the provider's texts, `Clear`). A refused text goes with the value, and the focus goes to the (first) input. A disabled or read-only picker shows no button.

```tsx [React]
<DateRangePicker label="Period" value={period} onValueChange={setPeriod} clearable />
```

```vue [Vue]
<DateRangePicker v-model="period" label="Period" clearable />
```

With the parts, put `DatePickerClearTrigger` in `DatePickerControl`, before `DatePickerTrigger`.

### The calendar

The calendar shows the days of a month; the button with the month's name turns it to the months of a year, then the years of a decade. It closes once a day (or the end of a range) is chosen; `closeOnSelect` turns that off. `startOfWeek` sets the first day of a week: `0` for Sunday, `1` for Monday. By default it comes from `locale`: Sunday in `en-US`, Monday in `uz`, `ru` and most of Europe.

The calendar is drawn only in the browser, so "today" is the reader's day, not the server's.

### The buttons of the calendar

The buttons to the month before and after show `‹` and `›`. Give your icons with `prevTrigger` and `nextTrigger` (React), or the `prev-trigger` and `next-trigger` slots (Vue). `null` leaves a button empty, for an icon drawn with CSS. The buttons keep their names for screen readers (`Previous month`, in the language of the [texts](https://shapeon.onlibs.dev/guide/texts)), so an icon needs no words. Words of your own in a button need the same words as its name, with `aria-label`: what a reader sees and what a screen reader says must match.

```tsx [React]
<DatePicker
  label="Delivery"
  name="delivery"
  prevTrigger={<ChevronLeft />}
  nextTrigger={<ChevronRight />}
/>
```

```vue [Vue]
<DatePicker v-model="day" label="Delivery" name="delivery">
  <template #prev-trigger><ChevronLeft /></template>
  <template #next-trigger><ChevronRight /></template>
</DatePicker>
```

For a calendar of your own shape, build it from its parts: `DatePickerCalendar` holds `DatePickerViewControl` (the header: `DatePickerPrevTrigger`, `DatePickerViewTrigger` with the month's name, `DatePickerNextTrigger`) and `DatePickerTable`. Each part left without children draws what it draws by default, so change only what you need: here the header goes under the days, the title first.

```tsx [React]
<DatePickerRoot name="delivery">
  <DatePickerLabel>Delivery</DatePickerLabel>
  <DatePickerControl>
    <DatePickerInput />
    <DatePickerTrigger />
  </DatePickerControl>
  <DatePickerContent>
    <DatePickerCalendar>
      <DatePickerTable />
      <DatePickerViewControl>
        <DatePickerViewTrigger />
        <DatePickerPrevTrigger><ChevronLeft /></DatePickerPrevTrigger>
        <DatePickerNextTrigger><ChevronRight /></DatePickerNextTrigger>
      </DatePickerViewControl>
    </DatePickerCalendar>
  </DatePickerContent>
</DatePickerRoot>
```

```vue [Vue]
<DatePickerRoot v-model="day" name="delivery">
  <DatePickerLabel>Delivery</DatePickerLabel>
  <DatePickerControl>
    <DatePickerInput />
    <DatePickerTrigger />
  </DatePickerControl>
  <DatePickerContent>
    <DatePickerCalendar>
      <DatePickerTable />
      <DatePickerViewControl>
        <DatePickerViewTrigger />
        <DatePickerPrevTrigger><ChevronLeft /></DatePickerPrevTrigger>
        <DatePickerNextTrigger><ChevronRight /></DatePickerNextTrigger>
      </DatePickerViewControl>
    </DatePickerCalendar>
  </DatePickerContent>
</DatePickerRoot>
```

### In a form

`required` stops the form until a day is chosen. A form reset returns to `defaultValue`, or to the first value of a controlled picker. If your change handler refuses a day, the old day and its text stay. Inside a `Field`, leave out `label`: the field's label names the input.

## Accessibility

In the input:

| Key | Does |
|---|---|
| Enter | Reads the typed date. |
| Alt + ↓ | Opens the calendar, as on the browser's own date input. |
| Tab | Moves on: with `clearable` and a value, to the clear button, where Enter or Space empties the picker. |

In the calendar:

| Key | Does |
|---|---|
| ←, →, ↑, ↓ | Moves to the day before or after, or a week up or down. |
| PageUp, PageDown | The month before or after; with Shift, the year. |
| Home, End | The first or last day of the month. |
| Enter, Space | Chooses the day. |
| Esc | Closes the calendar; focus goes back to the input. |

The days are a `grid`, each cell named with its whole date. The two inputs of a range are a group named by the label, and are called `Start date` and `End date` (`startLabel`, `endLabel`). The buttons are named `Open calendar`, `Previous month`, `Next month` and `Clear`, or in the language of [`ShapeonProvider`](https://shapeon.onlibs.dev/guide/texts); `triggerLabel`, `previousLabel`, `nextLabel` and `clearLabel` change that for one picker.

## Styling

| Part | Element | States |
|---|---|---|
| `date-picker-root` | `<div>` | `data-state="open"` / `"closed"`, `data-empty`, `data-disabled`, `data-readonly` |
| `date-picker-label` | `<label>` | `data-state`, `data-disabled`, `data-readonly`, `data-invalid` |
| `date-picker-control` | `<div>`, around the inputs and the button | `data-placeholder-shown`, `data-disabled`, `data-invalid` |
| `date-picker-input` | `<input>` | `data-state`, `data-placeholder-shown`, `data-invalid`; `aria-invalid` while its typed day is not taken |
| `date-picker-trigger` | `<button>` | `data-state`, `data-placement`, `data-disabled`, `data-invalid` |
| `date-picker-clear-trigger` | `<button>`, with `clearable` | `hidden` while there is no value, and in a disabled or read-only picker |
| `date-picker-positioner` | `<div>` | |
| `date-picker-content` | `<div>`, the calendar | `data-state`, `data-placement` |
| `date-picker-view` | `<div>`, the calendar | `data-view="day"` / `"month"` / `"year"` |
| `date-picker-view-control` | `<div>`, around the three buttons | `data-view` |
| `date-picker-prev-trigger`, `date-picker-next-trigger` | `<button>` | `data-disabled` |
| `date-picker-view-trigger` | `<button>`, the month's name | `data-view` |
| `date-picker-table`, `date-picker-table-head`, `-header`, `-body`, `-row`, `-cell` | the table | `data-view` |
| `date-picker-table-cell-trigger` | `<div>`, one day, month or year | `data-selected`, `data-today`, `data-in-range`, `data-range-start`, `data-range-end`, `data-unavailable`, `data-disabled`, `data-outside-range`, `data-weekend`, `data-focus` |

The calendar's position works as in [Select](https://shapeon.onlibs.dev/components/select#position-of-the-list).

## API

### DatePicker

React:

A whole date picker in one element: a label, an input, a button and the calendar. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the input.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: IsoDate \| null) => void` | Called with the chosen day as `2026-12-18`, or `null` when the input is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the calendar opens or closes. |
| `value` | `string \| null` | The chosen day, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | Chosen at first, when `value` is not set. A form reset returns to it. |
| `name` | `string` | Sends the day with the form under this name, as `2026-12-18`. Nothing while there is none. |
| `open` | `boolean` | Whether the calendar is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `min` | `string` | The first day that can be chosen, as `2026-01-31`. |
| `max` | `string` | The last day that can be chosen, as `2026-12-31`. |
| `isDateUnavailable` | `(date: IsoDate) => boolean` | Days that cannot be chosen, such as holidays: gets each day as `2026-12-18`. |
| `locale` | `string` | The language of the text in the input and the calendar, as for `Intl.DateTimeFormat`. Default: the provider's, else `en-US`. Not the browser's: the server and the browser write the same. |
| `startOfWeek` | `number` | The first day of a week: 0 for Sunday, 1 for Monday. Default: from `locale`, Monday in `uz` and `ru`. |
| `closeOnSelect` | `boolean` | Closes the calendar once a day (or a range) is chosen. Default true. |
| `format` | `string` | The shape of the text: `dd`, `mm` and `yyyy` once each, with any signs between them, such as `dd/mm/yyyy`, `yyyy-mm-dd` or `dd \| mm \| yyyy`. Typing, the placeholder and the reading of typed text follow it; the value and the form stay ISO. Default: the shape of `locale`. |
| `placeholder` | `string` | Shown while the input is empty. Default: the shape of a date in `locale`, `mm/dd/yyyy`. |
| `placement` | `Placement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the calendar, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the calendar. Default: the provider's texts, else `Open calendar`. |
| `previousLabel` | `string` | One name of the button to the month, year or decade before. Default: the provider's texts, by view. |
| `prevLabel` | `string` | The old name of `previousLabel`, which goes in 1.0. |
| `nextLabel` | `string` | One name of the button to the month, year or decade after. Default: the provider's texts, by view. |
| `clearLabel` | `string` | The name of the button that empties the value. Default: the provider's texts, else `Clear`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseDatePickerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `clearable` | `boolean` | Shows a button that empties the value, while there is one. Its name is `clearLabel`. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `prevTrigger` | `ReactNode` | What the button to the month before shows, such as an icon: `‹` when left out, nothing with `null`. |
| `nextTrigger` | `ReactNode` | What the button to the month after shows, such as an icon: `›` when left out, nothing with `null`. |

Vue:

Not in Vue.

### DatePickerRoot

React:

Holds the state of one day. Renders a `<div>` with the hidden input that sends it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: IsoDate \| null) => void` | Called with the chosen day as `2026-12-18`, or `null` when the input is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the calendar opens or closes. |
| `value` | `string \| null` | The chosen day, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | Chosen at first, when `value` is not set. A form reset returns to it. |
| `name` | `string` | Sends the day with the form under this name, as `2026-12-18`. Nothing while there is none. |
| `open` | `boolean` | Whether the calendar is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `min` | `string` | The first day that can be chosen, as `2026-01-31`. |
| `max` | `string` | The last day that can be chosen, as `2026-12-31`. |
| `isDateUnavailable` | `(date: IsoDate) => boolean` | Days that cannot be chosen, such as holidays: gets each day as `2026-12-18`. |
| `locale` | `string` | The language of the text in the input and the calendar, as for `Intl.DateTimeFormat`. Default: the provider's, else `en-US`. Not the browser's: the server and the browser write the same. |
| `startOfWeek` | `number` | The first day of a week: 0 for Sunday, 1 for Monday. Default: from `locale`, Monday in `uz` and `ru`. |
| `closeOnSelect` | `boolean` | Closes the calendar once a day (or a range) is chosen. Default true. |
| `format` | `string` | The shape of the text: `dd`, `mm` and `yyyy` once each, with any signs between them, such as `dd/mm/yyyy`, `yyyy-mm-dd` or `dd \| mm \| yyyy`. Typing, the placeholder and the reading of typed text follow it; the value and the form stay ISO. Default: the shape of `locale`. |
| `placeholder` | `string` | Shown while the input is empty. Default: the shape of a date in `locale`, `mm/dd/yyyy`. |
| `placement` | `Placement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the calendar, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the calendar. Default: the provider's texts, else `Open calendar`. |
| `previousLabel` | `string` | One name of the button to the month, year or decade before. Default: the provider's texts, by view. |
| `prevLabel` | `string` | The old name of `previousLabel`, which goes in 1.0. |
| `nextLabel` | `string` | One name of the button to the month, year or decade after. Default: the provider's texts, by view. |
| `clearLabel` | `string` | The name of the button that empties the value. Default: the provider's texts, else `Clear`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseDatePickerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DateRangePickerRoot

React:

Holds the state of a range. The parts of DatePicker work inside it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: DateRange \| null) => void` | Called with the chosen range once both of its days are there, or `null` when it is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the calendar opens or closes. |
| `value` | `DateRange \| null` | The chosen range, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `DateRange \| null` | Chosen at first, when `value` is not set. A form reset returns to it. |
| `startName` | `string` | Sends the first day with the form under this name. |
| `endName` | `string` | Sends the last day with the form under this name. |
| `startLabel` | `string` | The name of the input of the first day. Default: the provider's texts, else `Start date`. |
| `endLabel` | `string` | The name of the input of the last day. Default: the provider's texts, else `End date`. |
| `maxDays` | `number` | The longest range, in days with both ends counted: 7 lets a week be chosen. Once the first day is chosen in the calendar, the days farther from it cannot be; a longer typed range is not taken. The app's own value is not checked. |
| `open` | `boolean` | Whether the calendar is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `min` | `string` | The first day that can be chosen, as `2026-01-31`. |
| `max` | `string` | The last day that can be chosen, as `2026-12-31`. |
| `isDateUnavailable` | `(date: IsoDate) => boolean` | Days that cannot be chosen, such as holidays: gets each day as `2026-12-18`. |
| `locale` | `string` | The language of the text in the input and the calendar, as for `Intl.DateTimeFormat`. Default: the provider's, else `en-US`. Not the browser's: the server and the browser write the same. |
| `startOfWeek` | `number` | The first day of a week: 0 for Sunday, 1 for Monday. Default: from `locale`, Monday in `uz` and `ru`. |
| `closeOnSelect` | `boolean` | Closes the calendar once a day (or a range) is chosen. Default true. |
| `format` | `string` | The shape of the text: `dd`, `mm` and `yyyy` once each, with any signs between them, such as `dd/mm/yyyy`, `yyyy-mm-dd` or `dd \| mm \| yyyy`. Typing, the placeholder and the reading of typed text follow it; the value and the form stay ISO. Default: the shape of `locale`. |
| `placeholder` | `string` | Shown while the input is empty. Default: the shape of a date in `locale`, `mm/dd/yyyy`. |
| `placement` | `Placement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the calendar, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the calendar. Default: the provider's texts, else `Open calendar`. |
| `previousLabel` | `string` | One name of the button to the month, year or decade before. Default: the provider's texts, by view. |
| `prevLabel` | `string` | The old name of `previousLabel`, which goes in 1.0. |
| `nextLabel` | `string` | One name of the button to the month, year or decade after. Default: the provider's texts, by view. |
| `clearLabel` | `string` | The name of the button that empties the value. Default: the provider's texts, else `Clear`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseDateRangePickerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerLabel

React:

The label. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerControl

React:

Around the inputs and the buttons. The calendar lines up with it.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerInput

React:

The text of a day, in the format of `locale`.

| Prop | Type | Description |
|---|---|---|
| `index` | `number` | 1 for the input of the last day of a range. Default 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerTrigger

React:

The button that opens the calendar. Named for screen readers; draw an icon with CSS.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerClearTrigger

React:

The button that empties the value.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerContent

React:

The popup. On the page only while it is open. Without children it shows the calendar.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerPrevTrigger

React:

The button to the month, year or decade before. Named for screen readers; `‹` without children.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerNextTrigger

React:

The button to the month, year or decade after. Named for screen readers; `›` without children.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerViewTrigger

React:

The title of the calendar (`December 2026`), a button to the months, then to the years.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerViewControl

React:

The header of the calendar. Without children: `DatePickerPrevTrigger`, `DatePickerViewTrigger`, `DatePickerNextTrigger`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerTable

React:

The days, months or years of the calendar, in rows.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DatePickerCalendar

React:

The calendar: the days of a month, or the months of a year, or the years of a decade. Without children: `DatePickerViewControl` and `DatePickerTable`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DateRangePicker

React:

A whole date range picker in one element: a label, two inputs, a button and the calendar. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the first input.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: DateRange \| null) => void` | Called with the chosen range once both of its days are there, or `null` when it is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the calendar opens or closes. |
| `value` | `DateRange \| null` | The chosen range, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `DateRange \| null` | Chosen at first, when `value` is not set. A form reset returns to it. |
| `startName` | `string` | Sends the first day with the form under this name. |
| `endName` | `string` | Sends the last day with the form under this name. |
| `startLabel` | `string` | The name of the input of the first day. Default: the provider's texts, else `Start date`. |
| `endLabel` | `string` | The name of the input of the last day. Default: the provider's texts, else `End date`. |
| `maxDays` | `number` | The longest range, in days with both ends counted: 7 lets a week be chosen. Once the first day is chosen in the calendar, the days farther from it cannot be; a longer typed range is not taken. The app's own value is not checked. |
| `open` | `boolean` | Whether the calendar is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `min` | `string` | The first day that can be chosen, as `2026-01-31`. |
| `max` | `string` | The last day that can be chosen, as `2026-12-31`. |
| `isDateUnavailable` | `(date: IsoDate) => boolean` | Days that cannot be chosen, such as holidays: gets each day as `2026-12-18`. |
| `locale` | `string` | The language of the text in the input and the calendar, as for `Intl.DateTimeFormat`. Default: the provider's, else `en-US`. Not the browser's: the server and the browser write the same. |
| `startOfWeek` | `number` | The first day of a week: 0 for Sunday, 1 for Monday. Default: from `locale`, Monday in `uz` and `ru`. |
| `closeOnSelect` | `boolean` | Closes the calendar once a day (or a range) is chosen. Default true. |
| `format` | `string` | The shape of the text: `dd`, `mm` and `yyyy` once each, with any signs between them, such as `dd/mm/yyyy`, `yyyy-mm-dd` or `dd \| mm \| yyyy`. Typing, the placeholder and the reading of typed text follow it; the value and the form stay ISO. Default: the shape of `locale`. |
| `placeholder` | `string` | Shown while the input is empty. Default: the shape of a date in `locale`, `mm/dd/yyyy`. |
| `placement` | `Placement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the calendar, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the calendar. Default: the provider's texts, else `Open calendar`. |
| `previousLabel` | `string` | One name of the button to the month, year or decade before. Default: the provider's texts, by view. |
| `prevLabel` | `string` | The old name of `previousLabel`, which goes in 1.0. |
| `nextLabel` | `string` | One name of the button to the month, year or decade after. Default: the provider's texts, by view. |
| `clearLabel` | `string` | The name of the button that empties the value. Default: the provider's texts, else `Clear`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseDateRangePickerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `clearable` | `boolean` | Shows a button that empties the value, while there is one. Its name is `clearLabel`. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `prevTrigger` | `ReactNode` | What the button to the month before shows, such as an icon: `‹` when left out, nothing with `null`. |
| `nextTrigger` | `ReactNode` | What the button to the month after shows, such as an icon: `›` when left out, nothing with `null`. |
| `separator` | `ReactNode` | What stands between the two inputs: `–` when left out. Not read aloud. |

Vue:

Not in Vue.

### useDatePicker

React:

The date picker without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the calendar is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the calendar. |
| `value` (required) | `string \| null` | The value, as the change handler gets it: a day, a whole range, or `null`. |
| `setValue` (required) | `(value: string \| null) => void` | Chooses a day or a range, as the calendar would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the value: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the (first) input. |
| `goToPrev` (required) | `() => void` | Shows the month before (or the year, or the decade, in those views). |
| `goToNext` (required) | `() => void` | Shows the month after (or the year, or the decade). |
| `canGoPrev` (required) | `boolean` | Whether there is a month (year, decade) before to show, within `min`: as the button has it. |
| `canGoNext` (required) | `boolean` | Whether there is a month (year, decade) after to show, within `max`: as the button has it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your control element. |
| `getInputProps` (required) | `(index?: number) => HTMLAttributes<HTMLElement>` | `index` 1 is the input of the last day of a range. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `calendar` (required) | `() => DatePickerView<HTMLAttributes<HTMLElement>>` | The calendar as it is now: the day, month or year view. |
| `hiddenInputs` (required) | `{ name: string; value: IsoDate; }[]` | Hidden inputs that send the days with a form. Render them inside the root. |

Vue:

The date picker without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the calendar is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the calendar. |
| `value` (required) | `string \| null` | The value, as the change handler gets it: a day, a whole range, or `null`. |
| `setValue` (required) | `(value: string \| null) => void` | Chooses a day or a range, as the calendar would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the value: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the (first) input. |
| `goToPrev` (required) | `() => void` | Shows the month before (or the year, or the decade, in those views). |
| `goToNext` (required) | `() => void` | Shows the month after (or the year, or the decade). |
| `canGoPrev` (required) | `boolean` | Whether there is a month (year, decade) before to show, within `min`: as the button has it. |
| `canGoNext` (required) | `boolean` | Whether there is a month (year, decade) after to show, within `max`: as the button has it. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Attributes for your control element. |
| `getInputProps` (required) | `(index?: number) => HTMLAttributes` | `index` 1 is the input of the last day of a range. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `calendar` (required) | `() => DatePickerView<HTMLAttributes>` | The calendar as it is now: the day, month or year view. |
| `hiddenInputs` (required) | `{ name: string; value: IsoDate; }[]` | Hidden inputs that send the days with a form. Render them inside the root. |

### useDateRangePicker

React:

The date range picker without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the calendar is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the calendar. |
| `value` (required) | `DateRange \| null` | The value, as the change handler gets it: a day, a whole range, or `null`. |
| `setValue` (required) | `(value: DateRange \| null) => void` | Chooses a day or a range, as the calendar would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the value: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the (first) input. |
| `goToPrev` (required) | `() => void` | Shows the month before (or the year, or the decade, in those views). |
| `goToNext` (required) | `() => void` | Shows the month after (or the year, or the decade). |
| `canGoPrev` (required) | `boolean` | Whether there is a month (year, decade) before to show, within `min`: as the button has it. |
| `canGoNext` (required) | `boolean` | Whether there is a month (year, decade) after to show, within `max`: as the button has it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your control element. |
| `getInputProps` (required) | `(index?: number) => HTMLAttributes<HTMLElement>` | `index` 1 is the input of the last day of a range. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `calendar` (required) | `() => DatePickerView<HTMLAttributes<HTMLElement>>` | The calendar as it is now: the day, month or year view. |
| `hiddenInputs` (required) | `{ name: string; value: IsoDate; }[]` | Hidden inputs that send the days with a form. Render them inside the root. |

Vue:

The date range picker without components: bind the attributes with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the calendar is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the calendar. |
| `value` (required) | `DateRange \| null` | The value, as the change handler gets it: a day, a whole range, or `null`. |
| `setValue` (required) | `(value: DateRange \| null) => void` | Chooses a day or a range, as the calendar would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the value: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the (first) input. |
| `goToPrev` (required) | `() => void` | Shows the month before (or the year, or the decade, in those views). |
| `goToNext` (required) | `() => void` | Shows the month after (or the year, or the decade). |
| `canGoPrev` (required) | `boolean` | Whether there is a month (year, decade) before to show, within `min`: as the button has it. |
| `canGoNext` (required) | `boolean` | Whether there is a month (year, decade) after to show, within `max`: as the button has it. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Attributes for your control element. |
| `getInputProps` (required) | `(index?: number) => HTMLAttributes` | `index` 1 is the input of the last day of a range. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `calendar` (required) | `() => DatePickerView<HTMLAttributes>` | The calendar as it is now: the day, month or year view. |
| `hiddenInputs` (required) | `{ name: string; value: IsoDate; }[]` | Hidden inputs that send the days with a form. Render them inside the root. |
