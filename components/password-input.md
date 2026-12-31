# PasswordInput

A password input with a button that shows it as text.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { PasswordInput } from '@shapeon/react/password-input'

export function NewPassword() {
  return (
    <Field label="New password" description="At least 8 characters.">
      <PasswordInput name="password" autoComplete="new-password" minLength={8} required />
    </Field>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { PasswordInput } from '@shapeon/vue/password-input'
</script>

<template>
  <Field label="New password" description="At least 8 characters.">
    <PasswordInput name="password" autocomplete="new-password" :minlength="8" required />
  </Field>
</template>
```

## When to use

Use `PasswordInput` wherever a password is typed: signing in, making a new one, confirming an action. Seeing what was typed helps on a phone and with long passwords; the button lets people check it without typing it twice.

## Examples

### The simple form

The simple `PasswordInput` is written as its `<input>`: `name`, `value`, `defaultValue`, `onValueChange` (`v-model` in Vue), `required`, `minLength` and the other attributes go to the input, as with an [Input](https://shapeon.onlibs.dev/components/input). Its name comes from a `Field`; outside one, give it an `aria-label`.

`autoComplete` is `current-password` unless you give `new-password`, for a password that is being made: password managers then offer to fill it in, or to make one up.

### Showing it from code

`visible` and `onVisibleChange` (`v-model:visible` in Vue) control whether it shows as text; `defaultVisible` sets it at first.

### Your own button

In the parts, `PasswordInputToggle` is the button. Left empty, the kit draws an eye, crossed out while the password shows; give it your own icon as its content. Its name comes from the texts, so an icon needs nothing more.

```tsx [React]
<PasswordInputRoot>
  <PasswordInputInput name="password" />
  <PasswordInputToggle>
    <EyeIcon />
  </PasswordInputToggle>
</PasswordInputRoot>
```

```vue [Vue]
<PasswordInputRoot>
  <PasswordInputInput name="password" />
  <PasswordInputToggle>
    <EyeIcon />
  </PasswordInputToggle>
</PasswordInputRoot>
```

### Safety

- The password is hidden again when its form is sent or reset, so it does not stay on the screen.
- It has `spellcheck="false"`: a browser that checks spelling online does not get the text while it shows. It has no capital at its start and no corrections either.
- Showing it only changes the `type` of the input: the value stays in the input, as typed.

## Accessibility

| Key | Does |
|---|---|
| Tab | From the input to its button. |
| Enter, Space | On the button: shows or hides the password; focus stays on the button. |

The button is named "Show password" or "Hide password" in the language of the texts (`uz`: "Parolni ko‘rsatish", "Parolni yashirish"; `ru`: "Показать пароль", "Скрыть пароль") and points at the input with `aria-controls`. A click with the pointer leaves the focus in the input, so typing goes on.

## Styling

| Part | Element | States |
|---|---|---|
| `password-input-root` | `<div>` | `data-state="visible"` / `"hidden"`, `data-disabled` |
| `password-input-input` | `<input>`, also `input` | `data-state`, `data-invalid`, `data-disabled` |
| `password-input-toggle` | `<button>` | `data-state` |

## API

### PasswordInput

React:

A whole password input in one element, written as its input: every other attribute goes to the `<input>`. Its name comes from a `Field`; outside one, give it an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `value` | `string \| number \| null` | Set it together with `onValueChange` to control the input. `null` is an empty text. |
| `defaultValue` | `string \| number` | The text at first, when `value` is not set. A form reset returns to it. |
| `onValueChange` | `(value: string, event: ChangeEvent<HTMLInputElement>) => void` | Called with the text on every change. `onChange` works as on a plain `<input>`. |
| `onVisibleChange` | `(visible: boolean) => void` | Called when the password is shown or hidden. |
| `visible` | `boolean` | Whether the password shows as text. Set it together with the change handler to control it. |
| `defaultVisible` | `boolean` | Shown as text at first, when `visible` is not set. Default false. |
| `id` | `string` | Id of the input, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no input, and the button does nothing. Inside a `Field` the field can set it. |
| `api` | `UsePasswordInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PasswordInputRoot

React:

Holds the state. Renders a `<div>` around the input and its button.

| Prop | Type | Description |
|---|---|---|
| `onVisibleChange` | `(visible: boolean) => void` | Called when the password is shown or hidden. |
| `visible` | `boolean` | Whether the password shows as text. Set it together with the change handler to control it. |
| `defaultVisible` | `boolean` | Shown as text at first, when `visible` is not set. Default false. |
| `id` | `string` | Id of the input, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no input, and the button does nothing. Inside a `Field` the field can set it. |
| `api` | `UsePasswordInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PasswordInputInput

React:

The input. Works as an `Input`: `value`, `defaultValue`, `onValueChange`. `autoComplete` is `current-password` unless you give `new-password`, for a password that is being made.

| Prop | Type | Description |
|---|---|---|
| `value` | `string \| number \| null` | Set it together with `onValueChange` to control the input. `null` is an empty text. |
| `defaultValue` | `string \| number` | The text at first, when `value` is not set. A form reset returns to it. |
| `onValueChange` | `(value: string, event: ChangeEvent<HTMLInputElement>) => void` | Called with the text on every change. `onChange` works as on a plain `<input>`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PasswordInputToggle

React:

Shows the password as text, or hides it. Its name says which. Empty, the kit draws an eye.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### usePasswordInput

React:

The password input without components: spread the attributes on your own elements. To hide the password when its form is sent, call `hideOnFormEnd` from `@shapeon/core` with the input.

| Returns | Type | Description |
|---|---|---|
| `visible` (required) | `boolean` | Whether the password shows as text. |
| `setVisible` (required) | `(visible: boolean) => void` | Shows the password as text, or hides it. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getToggleProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your toggle element. |

Vue:

The password input without components: bind the attributes to your own elements with `v-bind`. To hide the password when its form is sent, call `hideOnFormEnd` from `@shapeon/core` with the input.

| Returns | Type | Description |
|---|---|---|
| `visible` (required) | `boolean` | Whether the password shows as text. |
| `setVisible` (required) | `(visible: boolean) => void` | Shows the password as text, or hides it. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getInputProps` (required) | `() => HTMLAttributes` | Attributes for your input element. |
| `getToggleProps` (required) | `() => HTMLAttributes` | Attributes for your toggle element. |
