# Button

A button that cannot be pressed twice while its work runs.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { useState } from 'react'

export function SaveButton() {
  const [saving, setSaving] = useState(false)
  const save = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }
  return (
    <div className="row">
      <Button loading={saving} onClick={save}>
        {saving ? 'Saving…' : 'Save'}
      </Button>
      <Button disabled>Delete</Button>
      <Button as="a" href="#links">
        A link
      </Button>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { ref } from 'vue'

const saving = ref(false)

function save() {
  saving.value = true
  setTimeout(() => (saving.value = false), 1500)
}
</script>

<template>
  <div class="row">
    <Button :loading="saving" @click="save">{{ saving ? 'Saving…' : 'Save' }}</Button>
    <Button disabled>Delete</Button>
    <Button as="a" href="#links">A link</Button>
  </div>
</template>
```

## When to use

Use `Button` for an action: save, send, open. For going to another page, use a link; when it must look like a button, render the button as the link with `as` (see [Links](#links)).

## Examples

### Kind, size and shape

The kit draws a button's kind and size from attributes, `data-variant` and `data-size`, and its shape from CSS variables. Choose them here, and copy the code: only what differs from the defaults is written.

### Loading

While `loading` is on, the button ignores clicks, so a second click cannot send a form twice. It keeps focus and is announced as busy. `disabled` would drop focus to the top of the page instead.

```tsx [React]
<Button type="submit" loading={saving}>Save</Button>
```

```vue [Vue]
<Button type="submit" :loading="saving">Save</Button>
```

### Inside a form

`Button` renders `type="button"`, so it does not send a form by accident. Give `type="submit"` to the one that sends it, and `type="reset"` for one that resets it.

### Links

`as` renders the button as another element, such as your router's link. A link has no `disabled`, so `disabled` and `loading` mark it with `aria-disabled` and stop its clicks.

```tsx [React]
import { Button } from '@shapeon/react/button'
import Link from 'next/link'

<Button as={Link} href="/docs">Docs</Button>
```

```vue [Vue]
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { RouterLink } from 'vue-router'
</script>

<template>
  <Button :as="RouterLink" to="/docs">Docs</Button>
</template>
```

## Accessibility

| Key | Does |
|---|---|
| Enter, Space | Presses the button. |

A loading button has `aria-busy="true"` and `aria-disabled="true"`, and keeps focus. An icon-only button needs `aria-label`.

## Styling

| Part | Element | States |
|---|---|---|
| `button` | `<button>` | `data-loading`, `data-disabled` |

## API

### Button

React:

Renders `<button type="button">`: inside a form it submits only with `type="submit"`.

| Prop | Type | Description |
|---|---|---|
| `disabled` | `boolean` | The button cannot be used. |
| `loading` | `boolean` | Work started by the button is running: it keeps focus, is announced as busy and ignores clicks, so a second click cannot send a form twice. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
