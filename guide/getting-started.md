# Getting started

Shapeon gives you components that behave right (focus, keyboard, screen readers, forms) and leaves the looks to you. This page takes you from install to a working form.

## Install

Install the package for your framework:

```sh [React]
npm install @shapeon/react
```

```sh [Vue]
npm install @shapeon/vue
```

pnpm, Yarn and Bun work the same way (`pnpm add`, `yarn add`, `bun add`). React 18 and newer, and Vue 3.5 and newer, are supported. The behaviour lives in `@shapeon/core`, which needs no framework: adapters for others can follow on it (see the [roadmap](https://shapeon.onlibs.dev/roadmap)).

Pick your framework on any code tab: every example and the API tables on the site follow it, and the choice is kept for your next visit.

## Import a component

Every component has its own entry point. Import from `@shapeon/react/<name>` or `@shapeon/vue/<name>`: only what you import ends up in your bundle.

```tsx [React]
import { Select } from '@shapeon/react/select'
```

```ts [Vue]
import { Select } from '@shapeon/vue/select'
```

## A first form

A field with a label and a hint, a select, and a submit button. Press **Send** to see what the form sends.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Field } from '@shapeon/react/field'
import { Input } from '@shapeon/react/input'
import { Select } from '@shapeon/react/select'
import { useState } from 'react'
import { cities } from './data'

export function FirstForm() {
  const [city, setCity] = useState<number | null>(null)
  const [sent, setSent] = useState('')
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSent(new URLSearchParams(new FormData(event.currentTarget) as never).toString())
      }}
    >
      <Field label="Name" description="As on your passport.">
        <Input name="name" required />
      </Field>
      <Select
        label="City"
        name="city"
        placeholder="Choose a city"
        items={cities}
        value={city}
        onValueChange={setCity}
      />
      <Button type="submit">Send</Button>
      <output>{sent}</output>
    </form>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Field } from '@shapeon/vue/field'
import { Input } from '@shapeon/vue/input'
import { Select } from '@shapeon/vue/select'
import { ref } from 'vue'
import { cities } from './data'

const city = ref<number | null>(null)
const sent = ref('')

function send(event: Event) {
  const form = event.currentTarget as HTMLFormElement
  sent.value = new URLSearchParams(new FormData(form) as never).toString()
}
</script>

<template>
  <form @submit.prevent="send">
    <Field label="Name" description="As on your passport.">
      <Input name="name" required />
    </Field>
    <Select v-model="city" label="City" name="city" placeholder="Choose a city" :items="cities" />
    <Button type="submit">Send</Button>
    <output>{{ sent }}</output>
  </form>
</template>
```

Three things happen without any extra code:

- The label names the input, and screen readers read the hint with it.
- The select sends its value (`city=2`), not its label, under its `name`.
- `required` stops the form while the name is empty, with the browser's own message.

## Add your styles

The components come without styles. Each part has a `data-shapeon` attribute, and its state is in `data-*` attributes:

```css
[data-shapeon~="select-trigger"] {
  padding: 6px 12px;
  border: 1px solid #8a8f98;
  border-radius: 8px;
}
[data-shapeon~="select-item"][data-highlighted] {
  background: #e6edff;
}
```

`className` (React) and `class` (Vue) work too, so Tailwind and CSS modules need nothing special. More in [Styling](https://shapeon.onlibs.dev/guide/styling).

## Next steps

- [Core concepts](https://shapeon.onlibs.dev/guide/concepts): the three ways to use a component, and how values work.
- [Forms](https://shapeon.onlibs.dev/guide/forms): names, reset, validation, and what is sent.
- [Components](https://shapeon.onlibs.dev/components/): every component, with live examples.
