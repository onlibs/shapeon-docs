# CascadeSelect

A choice in a tree, level by level: a region, then its district, then its mahalla.

React:

```tsx
import { CascadeSelect } from '@shapeon/react/cascade-select'
import { Field } from '@shapeon/react/field'
import { useState } from 'react'
import { addresses } from './data'

export function Address() {
  const [address, setAddress] = useState<string[] | null>(['tashkent', 'chilanzar', 'ch-1'])
  return (
    <div>
      <Field label="Address">
        <CascadeSelect
          name="address"
          items={addresses}
          value={address}
          onValueChange={setAddress}
          searchable
          clearable
        />
      </Field>
      <output>value: {JSON.stringify(address)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { CascadeSelect } from '@shapeon/vue/cascade-select'
import { Field } from '@shapeon/vue/field'
import { ref } from 'vue'
import { addresses } from './data'

const address = ref<string[] | null>(['tashkent', 'chilanzar', 'ch-1'])
</script>

<template>
  <div>
    <Field label="Address">
      <CascadeSelect v-model="address" name="address" :items="addresses" searchable clearable />
    </Field>
    <output>value: {{ JSON.stringify(address) }}</output>
  </div>
</template>
```

## When to use

Use `CascadeSelect` for a choice that lives in a tree: an address, a category of goods, a department of a company. Each level shows the items of the one chosen before it. For one flat list, use [Select](https://shapeon.onlibs.dev/components/select), or [Combobox](https://shapeon.onlibs.dev/components/combobox) when it is long.

## Examples

### Try the options

Choose a search, any level, the separator and the state, and copy the code: only what differs from the defaults is written.

### The value

`items` is the top level; each item has a `value`, a `label`, and `children` for the level under it, or none for a last item. `disabled` items cannot be chosen, nor anything under them.

The value is the path from the top: `['tashkent', 'chilanzar', 'ch-1']`, or `null` for none. `value` with `onValueChange` (React) or `v-model` (Vue) controls it; the change handler gets the items of the path too. A path that is not in the tree, goes through a disabled item, or ends on a branch, is not taken: given by the app, it shows as none and the form gets none.

The trigger names the path by its labels, `Toshkent / Chilonzor / 1-mavze`; `separator` puts other words between them.

### Any level

By default only a last item can be chosen. With `anyLevel`, any item can: a press or Enter on a branch chooses it, opens its level, and the levels stay open for a deeper choice.

### Levels that load

An item with `branch: true` has its items on a server: `loadChildren(item, { signal })` gets them when it opens.

React:

```tsx
import { CascadeSelect } from '@shapeon/react/cascade-select'
import { Field } from '@shapeon/react/field'
import { useState } from 'react'
import { lazyRegions, loadDistricts } from './data'

export function Delivery() {
  const [place, setPlace] = useState<string[] | null>(null)
  return (
    <div>
      <Field label="Delivery">
        <CascadeSelect
          name="delivery"
          items={lazyRegions}
          loadChildren={loadDistricts}
          value={place}
          onValueChange={setPlace}
        />
      </Field>
      <output>value: {JSON.stringify(place)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { CascadeSelect } from '@shapeon/vue/cascade-select'
import { Field } from '@shapeon/vue/field'
import { ref } from 'vue'
import { lazyRegions, loadDistricts } from './data'

const place = ref<string[] | null>(null)
</script>

<template>
  <div>
    <Field label="Delivery">
      <CascadeSelect
        v-model="place"
        name="delivery"
        :items="lazyRegions"
        :load-children="loadDistricts"
      />
    </Field>
    <output>value: {{ JSON.stringify(place) }}</output>
  </div>
</template>
```

- While a level loads, it says so, in the language of the texts.
- A level that loaded is kept for as long as the select is there, and is not asked for again.
- Moving to another branch calls off the one before it with `signal`. An answer that comes late is not taken.
- A level that failed says so, with a button that asks again.
- A value at first in a part that has not loaded loads its levels one after the other. The trigger names it once they come.

### Search

With `searchable`, a search field stands over the levels, and the focus goes to it when they open. A typed text shows the items that can be chosen, at every level, each with its path: `Toshkent / Chilonzor / Oʻzbekiston`, the text found in a `<mark>`. Case does not count, nor the shape of the Uzbek apostrophe: `oʻ`, `o'`, `o‘`, `o’` and `` o` `` find the same.

The search looks among the items it has, those of `items` and the levels that loaded, and shows the first 50 matches in the order of the tree: type more to find others. For items on a server, `searchItems(text, { signal })` gives the paths of the matches instead, each a list of items from the top; it is asked once typing stops, and the one before is called off. A match is chosen with its own items, so the trigger names it even when its levels never loaded; one that ends on a branch is left out, unless `anyLevel`.

### In a form

With `name`, a native select sends the last value of the path: the form gets `ch-1`, the id a server keeps for a mahalla. So the values of the last items should not repeat anywhere in the tree, and should not be empty texts: an empty one is what the form gets for none. `required` stops a form without a value, and the browser points at the trigger; a reset brings back `defaultValue`.

### On a narrow screen

With the kit, the levels stand side by side, each scrolling. On a screen narrower than 36rem only the last level shows, with a back button over it that goes up a level, as the left arrow key does.

## Accessibility

The trigger is a `combobox` that opens the levels. The focus stays on it, or in the search, and `aria-activedescendant` points at the item the keys are on. Each level is a `listbox` named by the item it belongs to, the first by the label. A branch says it has more after its label: "Toshkent, more inside". The items of the path chosen are `aria-selected`.

| Key | Does |
|---|---|
| ↓ ↑ | On the trigger: opens the levels. Then moves within a level, past disabled items. |
| → | Opens the level of a branch, and loads it if it must. ← in right-to-left text. |
| ← | Goes back up a level. → in right-to-left text. |
| Home End | The first and the last item of the level. In the search they move the caret. |
| Enter | On a last item: chooses it and closes. On a branch: opens it, and with `anyLevel` chooses it too. In a search: chooses the match. |
| Space | As Enter, on the trigger. In the search it types. |
| A letter | On the trigger: the next item of the level that starts with what is typed. |
| Esc | Closes, and the focus goes back to the trigger. |

## Styling

| Part | Element | States |
|---|---|---|
| `cascade-select-root` | `<div>` | `data-state="open"` / `"closed"`, `data-disabled`, `data-readonly`, `data-invalid` |
| `cascade-select-label` | `<label>` | `data-disabled`, `data-invalid` |
| `cascade-select-control` | `<div>` | `data-state`, `data-disabled`, `data-invalid` |
| `cascade-select-trigger` | `<button>` | `data-state`, `data-placeholder-shown`, `data-invalid` |
| `cascade-select-value-text` | `<span>` | `data-placeholder-shown` |
| `cascade-select-clear-trigger` | `<button>` | |
| `cascade-select-content` | `<div>` | `data-state`, `data-searching` |
| `cascade-select-search` | `<input>` | |
| `cascade-select-back-trigger` | `<button>` | |
| `cascade-select-levels` | `<div>` | `data-levels`, the number open |
| `cascade-select-column` | `<div>` | `data-depth`, `data-active` on the last, `data-state="ready"` / `"loading"` / `"error"` |
| `cascade-select-column-status` | `<div>` | `data-state` |
| `cascade-select-retry-trigger` | `<button>` | |
| `cascade-select-item` | `<div>` | `data-highlighted`, `data-state="checked"` on the path, `data-open` on a branch whose level is open, `data-has-children`, `data-disabled`, `data-depth`, `data-match` on a match |
| `cascade-select-item-text` | `<span>` | |
| `cascade-select-item-more` | `<span>` | Hidden but for screen readers |
| `cascade-select-item-indicator` | `<span>` | `data-has-children`, `data-state` |
| `cascade-select-match-list` | `<div>` | |
| `cascade-select-empty` | `<div>` | `data-state="loading"` / `"error"` / `"ready"` |
| `cascade-select-hidden-select` | `<select>` | |

The kit draws a chevron on a branch and a check on the last item of the value, from `--shapeon-icon-chevron` and `--shapeon-icon-check`.

## API

### CascadeSelect

React:

A whole cascade select in one element. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][] \| null, details: { items: Item[]; }) => void` | Called with the path chosen, from the top, and its items; `null` when it is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the levels open or close. |
| `items` (required) | `readonly Item[]` | The items of the top level, with the items under them. |
| `value` | `readonly Item["value"][] \| null` | The path chosen, from the top: `['tashkent', 'chilanzar']`; `null` for none. |
| `defaultValue` | `readonly Item["value"][] \| null` | The path at first, when `value` is not set. A form reset returns to it. |
| `anyLevel` | `boolean` | Any item can be chosen, not only a last one. |
| `separator` | `string` | Between the labels of the path, in the trigger and in a search's matches. Default ` / `. |
| `placeholder` | `string` | Shown while nothing is chosen. Default: the provider's texts, else `Choose`. |
| `searchable` | `boolean` | A search field over the levels, which finds items at every level with their paths. |
| `loadChildren` | `(item: Item, context: { signal: AbortSignal; }) => Promise<readonly Item[]>` | The items of a `branch` item, when it opens. |
| `searchItems` | `(text: string, context: { signal: AbortSignal; }) => Promise<readonly (readonly Item[])[]>` | Matches from a server instead: the paths of items, from the top, for a typed text. |
| `open` | `boolean` | Whether the levels are open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Where the levels stand. Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the levels, in pixels. Default 8. |
| `clearable` | `boolean` | A button that empties the choice, while there is one. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCascadeSelectReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |

Vue:

A whole cascade select in one element. ARIA attributes, `tabindex`, `autofocus` and focus handlers go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `label` | `string` | Leave it out inside a `Field`, which has its own. Or the `label` slot. |
| `modelValue` | `readonly Item["value"][] \| null` | The path chosen, from the top, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Item["value"][] \| null, details: { items: Item[]; }) => void` | Called with the path chosen and its items, or `null` when it is emptied. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `readonly Item["value"][] \| null` | The path at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `placeholder` | `string` | Shown while nothing is chosen. Default: the provider's texts, else `Choose`. |
| `items` (required) | `readonly Item[]` | The items of the top level, with the items under them. |
| `name` | `string` | Sends the value with the form under this name. |
| `separator` | `string` | Between the labels of the path, in the trigger and in a search's matches. Default ` / `. |
| `anyLevel` | `boolean` | Any item can be chosen, not only a last one. |
| `searchable` | `boolean` | A search field over the levels, which finds items at every level with their paths. |
| `loadChildren` | `(item: Item, context: { signal: AbortSignal; }) => Promise<readonly Item[]>` | The items of a `branch` item, when it opens. |
| `searchItems` | `(text: string, context: { signal: AbortSignal; }) => Promise<readonly (readonly Item[])[]>` | Matches from a server instead: the paths of items, from the top, for a typed text. |
| `open` | `boolean` | Whether the levels are open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Where the levels stand. Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the levels, in pixels. Default 8. |
| `clearable` | `boolean` | A button that empties the choice, while there is one. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The path is shown and sent, but cannot be changed. |
| `api` | `UseCascadeSelectReturn<Item> \| CascadeSelectApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### CascadeSelectRoot

React:

Holds the state. Renders a `<div>` around the parts, and the native select of a form.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: ItemValue[] \| null, details: { items: CascadeItem<ItemValue>[]; }) => void` | Called with the path chosen, from the top, and its items; `null` when it is emptied. |
| `onOpenChange` | `(open: boolean) => void` | Called when the levels open or close. |
| `items` (required) | `readonly CascadeItem<ItemValue>[]` | The items of the top level, with the items under them. |
| `value` | `readonly ItemValue[] \| null` | The path chosen, from the top: `['tashkent', 'chilanzar']`; `null` for none. |
| `defaultValue` | `readonly ItemValue[] \| null` | The path at first, when `value` is not set. A form reset returns to it. |
| `anyLevel` | `boolean` | Any item can be chosen, not only a last one. |
| `separator` | `string` | Between the labels of the path, in the trigger and in a search's matches. Default ` / `. |
| `placeholder` | `string` | Shown while nothing is chosen. Default: the provider's texts, else `Choose`. |
| `searchable` | `boolean` | A search field over the levels, which finds items at every level with their paths. |
| `loadChildren` | `(item: CascadeItem<ItemValue>, context: { signal: AbortSignal; }) => Promise<readonly CascadeItem<ItemValue>[]>` | The items of a `branch` item, when it opens. |
| `searchItems` | `(text: string, context: { signal: AbortSignal; }) => Promise<readonly (readonly CascadeItem<ItemValue>[])[]>` | Matches from a server instead: the paths of items, from the top, for a typed text. |
| `open` | `boolean` | Whether the levels are open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Where the levels stand. Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the levels, in pixels. Default 8. |
| `clearable` | `boolean` | A button that empties the choice, while there is one. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCascadeSelectReturn<CascadeItem<ItemValue>>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectLabel

React:

Names the select, and points at its trigger. Leave it out inside a `Field`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectControl

React:

Around the trigger and its buttons; the levels stand by it.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectTrigger

React:

Opens the levels, and names the path chosen. Without children it holds the value text.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectValueText

React:

The labels of the path chosen, or the placeholder.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectClearTrigger

React:

Empties the choice. Only with `clearable`, while there is one. Empty, the kit draws a cross.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectContent

React:

The levels. On the page only while open. Without children: the search (with `searchable`), the back button of a narrow screen, and the levels, or the matches of a search.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectSearch

React:

The search field over the levels. Typed in, it shows the matches at every level.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectBackTrigger

React:

Goes back up a level. Shown by the kit where one level shows at a time.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectLevels

React:

Around the levels, side by side. Without children, every level open.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectColumn

React:

A level: the items under a branch. Without children, its items, or that they load or failed.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `number` | Which level it is, by its place from the top: `0` for the top. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectColumnStatus

React:

What a level says while it loads, or when it failed.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `number` | Which level it is, by its place from the top: `0` for the top. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectRetryTrigger

React:

Loads a level that failed again.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `number` | Which level it is, by its place from the top: `0` for the top. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectItem

React:

An item of a level. Without children: its label, then a sign that it has more, or is chosen.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `number` | The level it is in, by its place from the top: `0` for the top. |
| `item` (required) | `CascadeItem<ItemValue>` | The item it stands for. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectMatchList

React:

The matches of a search, each with its path.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectMatch

React:

A match of a search: the labels of its path, the text found in a `<mark>`.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which match it is, by its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CascadeSelectEmpty

React:

What a search says while a server looks, when it failed, or found nothing.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useCascadeSelect

React:

The cascade select without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"][] \| null` | The path chosen, from the top; `null` for none. |
| `items` (required) | `Item[]` | The items along it. |
| `text` (required) | `string` | Its labels, with the separator between them; empty for none. |
| `formValue` (required) | `string` | What the form gets: the last value of the path, as a text; empty for none. |
| `open` (required) | `boolean` | Whether the levels are open. |
| `columns` (required) | `CascadeColumn<Item>[]` | The levels open, from the top. |
| `searching` (required) | `boolean` | Whether a search text is typed: the matches show instead of the levels. |
| `matches` (required) | `CascadeMatch<Item>[]` | The matches of the search. |
| `matchesStatus` (required) | `"error" \| "loading" \| "ready"` | Whether the matches of `searchItems` are on their way, or failed. |
| `more` (required) | `string` | What a branch says after its label, for screen readers: `, more inside`. |
| `searchable` (required) | `boolean` | Whether a search field shows over the levels. |
| `separator` (required) | `string` | Between the labels of a path. |
| `placeholder` (required) | `string` | What the trigger shows while nothing is chosen. |
| `words` (required) | `{ placeholder: string; back: string; loading: string; empty: string; search: string; clear: string; error: string; retry: string; more: string; }` | The words of its parts, in the language of the texts. |
| `setValue` (required) | `(value: readonly Item["value"][] \| null) => void` | Sets the path, `null` for none: one that cannot be chosen is not taken. |
| `clear` (required) | `() => void` | Empties the choice. |
| `setOpen` (required) | `(open: boolean) => void` | Opens the levels where the value is, or closes them. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `format` (required) | `(items: readonly Item[]) => string` | The labels of a path, with the separator between them. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your control element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getValueTextProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your value-text element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getSearchProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your search element. |
| `getBackTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your back-trigger element. |
| `getLevelsProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the levels, which stand side by side in it. |
| `getColumnProps` (required) | `(column: number) => HTMLAttributes<HTMLElement>` | Attributes for your column element. |
| `getColumnStatusProps` (required) | `(column: number) => HTMLAttributes<HTMLElement>` | What a level that is not ready says: it loads, or failed. |
| `getRetryTriggerProps` (required) | `(column: number) => HTMLAttributes<HTMLElement>` | Attributes for your retry-trigger element. |
| `getItemProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getItemTextProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes<HTMLElement>` | Attributes for your item-text element. |
| `getItemIndicatorProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes<HTMLElement>` | Attributes for your item-indicator element. |
| `getItemMoreProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes<HTMLElement>` | The words a branch says after its label, for screen readers: `api.more`. |
| `getMatchListProps` (required) | `() => HTMLAttributes<HTMLElement>` | The list of a search's matches. |
| `getMatchProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your match element. |
| `getEmptyProps` (required) | `() => HTMLAttributes<HTMLElement>` | What a search says when it finds nothing, or while it looks. |
| `getHiddenSelectProps` (required) | `() => HTMLAttributes<HTMLElement>` | The native select that sends the last value of the path with a form, and asks for one. |

Vue:

The cascade select without components: bind the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"][] \| null` | The path chosen, from the top; `null` for none. |
| `items` (required) | `Item[]` | The items along it. |
| `text` (required) | `string` | Its labels, with the separator between them; empty for none. |
| `formValue` (required) | `string` | What the form gets: the last value of the path, as a text; empty for none. |
| `open` (required) | `boolean` | Whether the levels are open. |
| `columns` (required) | `CascadeColumn<Item>[]` | The levels open, from the top. |
| `searching` (required) | `boolean` | Whether a search text is typed: the matches show instead of the levels. |
| `matches` (required) | `CascadeMatch<Item>[]` | The matches of the search. |
| `matchesStatus` (required) | `"error" \| "loading" \| "ready"` | Whether the matches of `searchItems` are on their way, or failed. |
| `more` (required) | `string` | What a branch says after its label, for screen readers: `, more inside`. |
| `searchable` (required) | `boolean` | Whether a search field shows over the levels. |
| `separator` (required) | `string` | Between the labels of a path. |
| `placeholder` (required) | `string` | What the trigger shows while nothing is chosen. |
| `words` (required) | `{ placeholder: string; back: string; loading: string; empty: string; search: string; clear: string; error: string; retry: string; more: string; }` | The words of its parts, in the language of the texts. |
| `setValue` (required) | `(value: readonly Item["value"][] \| null) => void` | Sets the path, `null` for none: one that cannot be chosen is not taken. |
| `clear` (required) | `() => void` | Empties the choice. |
| `setOpen` (required) | `(open: boolean) => void` | Opens the levels where the value is, or closes them. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `format` (required) | `(items: readonly Item[]) => string` | The labels of a path, with the separator between them. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Attributes for your control element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getValueTextProps` (required) | `() => HTMLAttributes` | Attributes for your value-text element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getSearchProps` (required) | `() => HTMLAttributes` | Attributes for your search element. |
| `getBackTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your back-trigger element. |
| `getLevelsProps` (required) | `() => HTMLAttributes` | Around the levels, which stand side by side in it. |
| `getColumnProps` (required) | `(column: number) => HTMLAttributes` | Attributes for your column element. |
| `getColumnStatusProps` (required) | `(column: number) => HTMLAttributes` | What a level that is not ready says: it loads, or failed. |
| `getRetryTriggerProps` (required) | `(column: number) => HTMLAttributes` | Attributes for your retry-trigger element. |
| `getItemProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes` | Attributes for your item element. |
| `getItemTextProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes` | Attributes for your item-text element. |
| `getItemIndicatorProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes` | Attributes for your item-indicator element. |
| `getItemMoreProps` (required) | `(props: CascadeItemProps<Item>) => HTMLAttributes` | The words a branch says after its label, for screen readers: `api.more`. |
| `getMatchListProps` (required) | `() => HTMLAttributes` | The list of a search's matches. |
| `getMatchProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your match element. |
| `getEmptyProps` (required) | `() => HTMLAttributes` | What a search says when it finds nothing, or while it looks. |
| `getHiddenSelectProps` (required) | `() => HTMLAttributes` | The native select that sends the last value of the path with a form, and asks for one. |
