# Checkbox

A yes-or-no choice, with its label.

React:

```tsx
import { Checkbox } from '@shapeon/react/checkbox'
import { useState } from 'react'

const tasks = ['Write', 'Review', 'Ship']

export function TaskList() {
  const [done, setDone] = useState(['Write'])
  return (
    <div className="stack">
      <Checkbox
        checked={done.length === tasks.length}
        indeterminate={done.length > 0 && done.length < tasks.length}
        onCheckedChange={(checked) => setDone(checked ? tasks : [])}
      >
        All tasks
      </Checkbox>
      {tasks.map((task) => (
        <Checkbox
          key={task}
          checked={done.includes(task)}
          onCheckedChange={(checked) =>
            setDone((now) => (checked ? [...now, task] : now.filter((name) => name !== task)))
          }
        >
          {task}
        </Checkbox>
      ))}
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Checkbox } from '@shapeon/vue/checkbox'
import { ref } from 'vue'

const tasks = ['Write', 'Review', 'Ship']
const done = ref(['Write'])

function toggle(task: string, checked: boolean) {
  done.value = checked ? [...done.value, task] : done.value.filter((name) => name !== task)
}
</script>

<template>
  <div class="stack">
    <Checkbox
      :model-value="done.length === tasks.length"
      :indeterminate="done.length > 0 && done.length < tasks.length"
      @update:model-value="(checked: boolean) => (done = checked ? tasks : [])"
    >
      All tasks
    </Checkbox>
    <Checkbox
      v-for="task in tasks"
      :key="task"
      :model-value="done.includes(task)"
      @update:model-value="(checked: boolean) => toggle(task, checked)"
    >
      {{ task }}
    </Checkbox>
  </div>
</template>
```

## When to use

Use `Checkbox` for one choice that the user confirms later, with a button: "I agree", "Remember me". For a setting that takes effect at once, use [Switch](https://shapeon.onlibs.dev/components/switch). For several choices under one name, use [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group).

## Examples

### Checked and partly checked

`checked` is always `true` or `false`, so `onCheckedChange={setChecked}` needs no extra check. "Partly checked", as for an "All" box when only some are, is a separate `indeterminate`: it changes how the box looks and what screen readers hear, not the value.

### In a form

Give `name`, and the form sends `value` while the box is checked: `on` by default, as in HTML. Nothing is sent while it is not checked. `required` stops the form until it is checked.

```tsx [React]
<Checkbox name="terms" required>I agree to the terms</Checkbox>
```

```vue [Vue]
<Checkbox name="terms" required>I agree to the terms</Checkbox>
```

### The mark in the box

The box is a `span` that you draw with CSS from `data-state`. To put an icon in it, give `indicator` (React) or the `indicator` slot (Vue).

### Inside a group

A `Checkbox` with a `value` inside a [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group) belongs to the group: it takes its state, `name` and `disabled` from it.

## Accessibility

| Key | Does |
|---|---|
| Space | Checks or unchecks the box. |

The label is part of the checkbox, so a click on the text works too. A hidden native checkbox takes the focus, and screen readers hear it as one; with `indeterminate` they hear "mixed".

## Styling

| Part | Element | States |
|---|---|---|
| `checkbox-root` | `<label>` | `data-state`, `data-disabled`, `data-readonly`, `data-invalid`, `data-required`, `data-focus-visible`, `data-hover` |
| `checkbox-control` | `<span>`, the box | the same |
| `checkbox-indicator` | `<span>`, the mark | the same |
| `checkbox-label` | `<span>` | the same |
| `checkbox-input` | `<input type="checkbox">`, hidden | |

`data-state` is `checked`, `unchecked` or `indeterminate`.

## API

### Checkbox

React:

A whole checkbox in one element; `children` is its label.

| Prop | Type | Description |
|---|---|---|
| `indicator` | `ReactNode` | The mark in the box, for example an icon. Without it, draw one with CSS. |
| `onFocus` | `FocusEventHandler<HTMLInputElement>` | The hidden input inside takes the focus; this is called when it does. |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | Called when the hidden input inside loses the focus. |
| `onCheckedChange` | `(checked: boolean) => void` | Called with `true` or `false` on every change. |
| `indeterminate` | `boolean` | Neither on nor off, for "some of them are selected". A click turns the checkbox on. With `checked` it stays until you turn it off; without, it is only the first state. |
| `checked` | `boolean` | Whether it is on. Set it together with the change handler to control it. |
| `defaultChecked` | `boolean` | On at first, when `checked` is not set. A form reset returns to it. |
| `value` | `ItemValue` | What a form sends while it is on. Default `on`, as in HTML. Nothing is sent while it is off. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCheckboxReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CheckboxRoot

React:

Holds the state. Renders a `<label>`, so a click anywhere in it counts. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the native input.

| Prop | Type | Description |
|---|---|---|
| `onFocus` | `FocusEventHandler<HTMLInputElement>` | The hidden input inside takes the focus; this is called when it does. |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | Called when the hidden input inside loses the focus. |
| `onCheckedChange` | `(checked: boolean) => void` | Called with `true` or `false` on every change. |
| `indeterminate` | `boolean` | Neither on nor off, for "some of them are selected". A click turns the checkbox on. With `checked` it stays until you turn it off; without, it is only the first state. |
| `checked` | `boolean` | Whether it is on. Set it together with the change handler to control it. |
| `defaultChecked` | `boolean` | On at first, when `checked` is not set. A form reset returns to it. |
| `value` | `ItemValue` | What a form sends while it is on. Default `on`, as in HTML. Nothing is sent while it is off. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCheckboxReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CheckboxControl

React:

The box. Draw it with `data-state`: `checked`, `unchecked` or `indeterminate`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CheckboxIndicator

React:

The mark in the box. Hidden while the checkbox is off.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CheckboxLabel

React:

The text next to the control. Without it, give the root an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useCheckbox

React:

The checkbox without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `checked` (required) | `boolean` | Whether the box is checked. |
| `indeterminate` (required) | `boolean` | Drawn as partly checked (`data-state="indeterminate"`); `checked` keeps its own value. |
| `setChecked` (required) | `(checked: boolean) => void` | Checks or unchecks the box, as a click would: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the hidden input, which is what takes it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | The `<label>` around everything. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | The box that is drawn. |
| `getIndicatorProps` (required) | `() => HTMLAttributes<HTMLElement>` | The mark in the box, hidden while the checkbox is off. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | The native checkbox, hidden from the eye only. Render it inside the root. |

Vue:

The checkbox without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `checked` (required) | `boolean` | Whether the box is checked. |
| `indeterminate` (required) | `boolean` | Drawn as partly checked (`data-state="indeterminate"`); `checked` keeps its own value. |
| `setChecked` (required) | `(checked: boolean) => void` | Checks or unchecks the box, as a click would: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the hidden input, which is what takes it. |
| `getRootProps` (required) | `() => HTMLAttributes` | The `<label>` around everything. |
| `getControlProps` (required) | `() => HTMLAttributes` | The box that is drawn. |
| `getIndicatorProps` (required) | `() => HTMLAttributes` | The mark in the box, hidden while the checkbox is off. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getInputProps` (required) | `() => HTMLAttributes` | The native checkbox, hidden from the eye only. Render it inside the root. |
