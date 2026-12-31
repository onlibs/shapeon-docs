# Steps

The steps of a longer task: where you are, what is done, what is ahead.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { Input } from '@shapeon/react/input'
import { Steps } from '@shapeon/react/steps'

export function Checkout() {
  return (
    <Steps
      aria-label="Checkout"
      completed="Thank you: the order is placed."
      items={[
        {
          label: 'Address',
          description: 'Where to send it',
          content: (
            <Field label="Street">
              <Input name="street" />
            </Field>
          ),
        },
        { label: 'Delivery', content: 'A courier brings it tomorrow.' },
        { label: 'Payment', content: 'Pay on delivery, in cash or by card.' },
      ]}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { Input } from '@shapeon/vue/input'
import { Steps } from '@shapeon/vue/steps'

const items = [
  { label: 'Address', description: 'Where to send it' },
  { label: 'Delivery', content: 'A courier brings it tomorrow.' },
  { label: 'Payment', content: 'Pay on delivery, in cash or by card.' },
]
</script>

<template>
  <Steps aria-label="Checkout" completed="Thank you: the order is placed." :items="items">
    <template #content="{ item, index }">
      <Field v-if="index === 0" label="Street">
        <Input name="street" />
      </Field>
      <template v-else>{{ item.content }}</template>
    </template>
  </Steps>
</template>
```

## When to use

Use `Steps` for a task that is easier in parts done one after another: a checkout, signing up, a long form. For views that people switch between freely, use [Tabs](https://shapeon.onlibs.dev/components/tabs); for the place of a page in the site, [Breadcrumbs](https://shapeon.onlibs.dev/components/breadcrumbs).

## Examples

### Try the options

Choose the step at first, the order, the buttons and the direction, and copy the code: only what differs from the defaults is written.

### The simple form

`items` are the steps, in order: `label`, an optional `description`, and the `content` that shows while the step is open (in Vue the `content` slot gets `item` and `index`). Back and next buttons come under them; `actions={false}` leaves them out, for your own. `completed` shows once every step is done. `aria-label` names the list; without it, it is "Steps" in the language of the texts.

### Its step from the app

`step` and `onStepChange` (`v-model` in Vue) control the open step, from 0; `defaultStep` sets it at first. The number of steps means that every one is done. A step below 0 opens the first one, one past the end means every step is done, a fraction is rounded down and anything that is not a number opens the first, so a value from a URL cannot break it. When `items` get fewer than the open step, every step is done, and `onStepChange` says so.

Check a step before going on in your own handler: give the buttons out with `actions={false}`, and call `setStep` or `goToNext` from `useSteps` (or set `step`) when the step is valid.

### In order, or not

By default the steps are done in order: those ahead open only with the next button, and those done can always be opened again. `linear={false}` lets every step open from the list. `orientation="vertical"` puts the steps in a column.

### The fields of every step

Every content stays on the page, hidden while another step is open. The fields of a form keep what was typed in them, and a form around the steps sends them all.

## Accessibility

| Key | Does |
|---|---|
| Tab | Through the steps that can be opened, then the content and the buttons. |
| Enter, Space | Opens the step, or presses back or next. |

The steps are an ordered list. The open one has `aria-current="step"`; a step that is done says so after its label ("completed", `uz`: "bajarilgan", `ru`: "выполнен"); a step that cannot be opened yet is a disabled button. Back at the first step and next once every step is done say that they do nothing (`aria-disabled`) and keep the focus, instead of losing it. Each content is a group named by the trigger of its step: in your own markup, keep a `StepsTrigger` for every `StepsContent`.

## Styling

| Part | Element | States |
|---|---|---|
| `steps-root` | `<div>` | `data-orientation`, `data-complete` |
| `steps-list` | `<ol>` | `data-orientation` |
| `steps-item` | `<li>` | `data-state="complete"` / `"current"` / `"upcoming"` |
| `steps-trigger` | `<button>` | `data-state`, `disabled` |
| `steps-indicator` | `<span>`, the number | `data-state` |
| `steps-label`, `steps-description` | `<span>` | |
| `steps-content` | `<div>` | `data-state`, `hidden` |
| `steps-completed` | `<div>` | `hidden` |
| `steps-next`, `steps-prev` | `<button>` | `aria-disabled`, `data-disabled` |

## API

### Steps

React:

Whole steps in one element: the list, the content of the open step, and the back and next buttons. `aria-label` goes to the list; other attributes, such as `className`, to the root.

| Prop | Type | Description |
|---|---|---|
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `step` | `number` | The step that is open, from 0. The number of steps means that every one is done. Set it together with the change handler to control it. |
| `onStepChange` | `(step: number) => void` | Called with the step that opens. |
| `defaultStep` | `number` | The step at first, when `step` is not set. Default 0. |
| `linear` | `boolean` | Steps are done in order: those ahead are reached only with the next button. Steps already done can always be opened again. Default true. |
| `api` | `UseStepsReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `items` (required) | `readonly StepItem[]` | The steps, in order. |
| `completed` | `ReactNode` | What shows once every step is done. |
| `actions` | `boolean` | The back and next buttons under the steps. Default true. |

Vue:

Not in Vue.

### StepsRoot

React:

Holds the state. Renders a `<div>`. Needs `count`, or the `api` of `useSteps`.

| Prop | Type | Description |
|---|---|---|
| `count` | `number` | How many steps there are. |
| `onStepChange` | `(step: number) => void` | Called with the step that opens. |
| `step` | `number` | The step that is open, from 0. The number of steps means that every one is done. Set it together with the change handler to control it. |
| `defaultStep` | `number` | The step at first, when `step` is not set. Default 0. |
| `linear` | `boolean` | Steps are done in order: those ahead are reached only with the next button. Steps already done can always be opened again. Default true. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `api` | `UseStepsReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsList

React:

The list of steps. Named "Steps" in the language of the texts, unless you give `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsItem

React:

One step in the list.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which step it is, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsTrigger

React:

Opens its step: one that is done, or any with `linear={false}`. Says to screen readers which step is open and which are done.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsIndicator

React:

The mark of a step. Its number, unless you give your own content.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsLabel

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsDescription

React:

Inside a trigger, after the label. Screen readers hear a pause between them.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsContent

React:

What a step shows. Every one stays on the page, hidden while another step is open: the fields of a form keep what was typed in them.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which step it is, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsCompleted

React:

Shows once every step is done.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsNext

React:

Opens the next step; after the last one, every step is done. "Next" in the language of the texts.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### StepsPrev

React:

Opens the step before. "Back" in the language of the texts.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useSteps

React:

The steps without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `step` (required) | `number` | The open step, from 0; `count` when every step is done. |
| `count` (required) | `number` | How many steps there are. |
| `completed` (required) | `boolean` | Whether every step is done. |
| `setStep` (required) | `(step: number) => void` | Opens a step: brought into range, as `step` is. |
| `goToNext` (required) | `() => void` | Opens the next step; after the last one, every step is done. |
| `goToPrev` (required) | `() => void` | Opens the step before. |
| `getStepState` (required) | `(index: number) => StepState` | Whether a step is done, open or ahead, and whether its trigger opens it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your list element. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getTriggerProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getIndicatorProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your indicator element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your description element. |
| `statusText` (required) | `(index: number) => string` | What a trigger says to screen readers after its label: that its step is done, or nothing. |
| `getStatusProps` (required) | `() => HTMLAttributes<HTMLElement>` | The element of that text: out of sight. |
| `getContentProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getCompletedProps` (required) | `() => HTMLAttributes<HTMLElement>` | What shows once every step is done. |
| `getNextProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your next element. |
| `getPrevProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your prev element. |

Vue:

The steps without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `step` (required) | `number` | The open step, from 0; `count` when every step is done. |
| `count` (required) | `number` | How many steps there are. |
| `completed` (required) | `boolean` | Whether every step is done. |
| `setStep` (required) | `(step: number) => void` | Opens a step: brought into range, as `step` is. |
| `goToNext` (required) | `() => void` | Opens the next step; after the last one, every step is done. |
| `goToPrev` (required) | `() => void` | Opens the step before. |
| `getStepState` (required) | `(index: number) => StepState` | Whether a step is done, open or ahead, and whether its trigger opens it. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes` | Attributes for your list element. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your item element. |
| `getTriggerProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your trigger element. |
| `getIndicatorProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your indicator element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes` | Attributes for your description element. |
| `statusText` (required) | `(index: number) => string` | What a trigger says to screen readers after its label: that its step is done, or nothing. |
| `getStatusProps` (required) | `() => HTMLAttributes` | The element of that text: out of sight. |
| `getContentProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your content element. |
| `getCompletedProps` (required) | `() => HTMLAttributes` | What shows once every step is done. |
| `getNextProps` (required) | `() => HTMLAttributes` | Attributes for your next element. |
| `getPrevProps` (required) | `() => HTMLAttributes` | Attributes for your prev element. |
