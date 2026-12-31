# Textarea

Several lines of text. It is a plain `<textarea>`, and it can grow with what is typed.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { Textarea } from '@shapeon/react/textarea'
import { useState } from 'react'

export function NoteField() {
  const [note, setNote] = useState('')
  return (
    <Field label="Note" description={`${note.length} of 200 characters`}>
      <Textarea
        name="note"
        rows={2}
        maxLength={200}
        autoResize
        value={note}
        onValueChange={setNote}
      />
    </Field>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { Textarea } from '@shapeon/vue/textarea'
import { ref } from 'vue'

const note = ref('')
</script>

<template>
  <Field label="Note" :description="`${note.length} of 200 characters`">
    <Textarea v-model="note" name="note" rows="2" maxlength="200" auto-resize />
  </Field>
</template>
```

## When to use

Use `Textarea` for text that can take more than one line: a note, a message, an address. For one line, use [Input](https://shapeon.onlibs.dev/components/input).

## Examples

### Growing with the text

`autoResize` makes the textarea as high as its text: from `rows` lines at least, up to the `max-height` that your CSS gives it. Past that it scrolls.

### Controlled and uncontrolled

As with `Input`: `defaultValue` sets the first text, and a form reset returns to it. `value` with `onValueChange` (`v-model` in Vue) keeps the text in your state. Every attribute of `<textarea>` works: `rows`, `maxLength`, `placeholder`, `name`.

## Accessibility

Name it with a `Field`, a `<label for>`, or `aria-label`. Inside a `Field` it gets its id, its `aria-describedby` and `aria-invalid` from the field.

## Styling

| Part | Element | States |
|---|---|---|
| `textarea` | `<textarea>` | `data-disabled`, `data-readonly`, `data-invalid` |

## API

### Textarea

React:

| Prop | Type | Description |
|---|---|---|
| `value` | `string \| number \| null` | Set it together with `onValueChange` to control the text. `null` is an empty text. |
| `defaultValue` | `string \| number` | The text at first, when `value` is not set. A form reset returns to it. |
| `onValueChange` | `(value: string, event: ChangeEvent<HTMLTextAreaElement>) => void` | Called with the text on every change. `onChange` works as on a plain `<textarea>`. |
| `autoResize` | `boolean` | As high as its text: from `rows` up to the `max-height` of your CSS. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
