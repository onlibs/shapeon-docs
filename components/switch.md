# Switch

An on-or-off setting that takes effect at once.

React:

```tsx
import { Switch } from '@shapeon/react/switch'
import { useState } from 'react'

export function Alerts() {
  const [on, setOn] = useState(true)
  return (
    <div>
      <Switch name="alerts" checked={on} onCheckedChange={setOn}>
        Email me about new orders
      </Switch>
      <output>{on ? 'on' : 'off'}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Switch } from '@shapeon/vue/switch'
import { ref } from 'vue'

const on = ref(true)
</script>

<template>
  <div>
    <Switch v-model="on" name="alerts">Email me about new orders</Switch>
    <output>{{ on ? 'on' : 'off' }}</output>
  </div>
</template>
```

## When to use

Use `Switch` when the change happens as soon as it is flipped: notifications, dark mode. When the choice waits for a button ("I agree"), use [Checkbox](https://shapeon.onlibs.dev/components/checkbox).

## Examples

### Checked

`checked` is always `true` or `false`. `defaultChecked` sets the first state; `checked` with `onCheckedChange` (`v-model` in Vue) keeps it in your state.

### In a form

Give `name`, and the form sends `value` while it is on: `on` by default. Nothing is sent while it is off.

## Accessibility

| Key | Does |
|---|---|
| Space | Turns it on or off. |

A hidden native input with `role="switch"` takes the focus, so screen readers say "switch, on". The label is part of the switch.

## Styling

| Part | Element | States |
|---|---|---|
| `switch-root` | `<label>` | `data-state="checked"` / `"unchecked"`, `data-disabled`, `data-readonly`, `data-invalid`, `data-focus-visible`, `data-hover` |
| `switch-control` | `<span>`, the track | the same |
| `switch-thumb` | `<span>`, the knob | the same |
| `switch-label` | `<span>` | the same |
| `switch-input` | `<input>`, hidden | |

## API

### Switch

React:

A whole switch in one element; `children` is its label.

| Prop | Type | Description |
|---|---|---|
| `onFocus` | `FocusEventHandler<HTMLInputElement>` | The hidden input inside takes the focus; this is called when it does. |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | Called when the hidden input inside loses the focus. |
| `onCheckedChange` | `(checked: boolean) => void` | Called with `true` or `false` on every change. |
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
| `api` | `UseSwitchReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SwitchRoot

React:

Holds the state. Renders a `<label>`, so a click anywhere in it counts. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the native input.

| Prop | Type | Description |
|---|---|---|
| `onFocus` | `FocusEventHandler<HTMLInputElement>` | The hidden input inside takes the focus; this is called when it does. |
| `onBlur` | `FocusEventHandler<HTMLInputElement>` | Called when the hidden input inside loses the focus. |
| `onCheckedChange` | `(checked: boolean) => void` | Called with `true` or `false` on every change. |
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
| `api` | `UseSwitchReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SwitchControl

React:

The track. Draw it with `data-state`: `checked` or `unchecked`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SwitchThumb

React:

The part that moves.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SwitchLabel

React:

The text next to the control. Without it, give the root an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useSwitch

React:

The switch without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `checked` (required) | `boolean` | Whether the switch is on. |
| `setChecked` (required) | `(checked: boolean) => void` | Turns the switch on or off, as a click would: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the hidden input, which is what takes it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | The `<label>` around everything. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | The track that is drawn. |
| `getThumbProps` (required) | `() => HTMLAttributes<HTMLElement>` | The part that moves. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | The native checkbox, hidden from the eye only. Render it inside the root. |

Vue:

The switch without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `checked` (required) | `boolean` | Whether the switch is on. |
| `setChecked` (required) | `(checked: boolean) => void` | Turns the switch on or off, as a click would: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the hidden input, which is what takes it. |
| `getRootProps` (required) | `() => HTMLAttributes` | The `<label>` around everything. |
| `getControlProps` (required) | `() => HTMLAttributes` | The track that is drawn. |
| `getThumbProps` (required) | `() => HTMLAttributes` | The part that moves. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getInputProps` (required) | `() => HTMLAttributes` | The native checkbox, hidden from the eye only. Render it inside the root. |
