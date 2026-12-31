# Combobox

Choose one item by typing a part of its label.

React:

```tsx
import { Combobox } from '@shapeon/react/combobox'
import { useState } from 'react'
import { cities } from './data'

export function CitySearch() {
  const [city, setCity] = useState<number | null>(null)
  return (
    <div>
      <Combobox
        label="City"
        name="city"
        placeholder="Type a city"
        items={cities}
        value={city}
        onValueChange={setCity}
      />
      <output>value: {String(city)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Combobox } from '@shapeon/vue/combobox'
import { ref } from 'vue'
import { cities } from './data'

const city = ref<number | null>(null)
</script>

<template>
  <div>
    <Combobox v-model="city" label="City" name="city" placeholder="Type a city" :items="cities" />
    <output>value: {{ String(city) }}</output>
  </div>
</template>
```

## When to use

Use `Combobox` when the list is long, or comes from a server, and people know what they look for: a city, a customer, a product. For a short list to look through, use [Select](https://shapeon.onlibs.dev/components/select).

## Examples

### Try the options

Choose one city or several, how the list opens and the state, and copy the code: only what differs from the defaults is written.

### The value

The value works as in Select: the `value` of one of the `items`, or `null`. The change handler gives the whole item as its second argument. The input shows the text being typed, and the selected item's label otherwise.

### Search

Typed text narrows the list to the items whose label has it. Capital and small letters, letters with and without marks, and the kinds of apostrophe (`'`, `ʻ`, `‘`) make no difference, so `fargona` finds Fargʻona. Enter picks the first match. After a pick the input shows its label, and the list opens with every item again.

`filter` sets your own rule: `(item, search) => boolean`.

### Results from a server

Give `filter={false}`, so the items are shown as they come, and look them up in `onSearchChange` (`@search-change` in Vue). It gets the typed text, and `''` once the search is over, with a `signal` that ends when the next text comes: give it to `fetch`, and an old answer never lands over a new one. While `loading` is on, screen readers hear that results are loading.

React:

```tsx
import { Combobox } from '@shapeon/react/combobox'
import { useRef, useState } from 'react'
import { type City, cities, findCities } from './data'

export function ServerSearch() {
  const [found, setFound] = useState<City[]>(cities)
  const [loading, setLoading] = useState(false)
  const last = useRef(0)
  const search = async (text: string) => {
    const call = ++last.current
    setLoading(true)
    const result = await findCities(text)
    // An older answer that comes late is dropped.
    if (call !== last.current) return
    setFound(result)
    setLoading(false)
  }
  return (
    <Combobox
      label="City"
      name="city"
      items={found}
      filter={false}
      loading={loading}
      onSearchChange={search}
      renderItem={(city) => `${city.label} (${city.region})`}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Combobox } from '@shapeon/vue/combobox'
import { ref } from 'vue'
import { type City, cities, findCities } from './data'

const found = ref<City[]>(cities)
const loading = ref(false)
let last = 0

async function search(text: string) {
  const call = ++last
  loading.value = true
  const result = await findCities(text)
  // An older answer that comes late is dropped.
  if (call !== last) return
  found.value = result
  loading.value = false
}
</script>

<template>
  <Combobox label="City" name="city" :items="found" :filter="false" :loading="loading" @search-change="search">
    <template #item="{ item }">{{ item.label }} ({{ item.region }})</template>
  </Combobox>
</template>
```

The selected item's label stays in the input even when the next results leave that item out.

### Long lists, page by page

Give `hasMore` and `onLoadMore` (`has-more` and `@load-more` in Vue). When the list is scrolled near its end, or its last item is highlighted with the keyboard, the next page is asked for, once per page; after a request that ended with an error, the next scroll asks again. A list too short to scroll asks at once, until it fills. Pages count all the items: with results from a server, search there too (`filter={false}` and `onSearchChange`), as below. A new search ends the `signal` of the page that was coming, and no page is asked for until its results are in.

While `loading` is on, the loading part shows under the items: put your spinner in it, with `renderLoading` (React), the `loading` slot (Vue), or `ComboboxLoading` among the parts. For a button of your own, `loadMore()` of the hook asks for the next page at once. With `position: sticky; bottom: 0` the loading part stays in view at the bottom of the list, where the eye is.

React:

```tsx
import { Combobox } from '@shapeon/react/combobox'
import { useState } from 'react'
import { type Place, places, placesAfter } from './data'

export function Pages() {
  const [shown, setShown] = useState<Place[]>(() => places.slice(0, 20))
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  // One page of the places with the text, after those already shown.
  const load = async (after: Place[], typed: string, signal: AbortSignal) => {
    setLoading(true)
    try {
      const page = await placesAfter(after.length, typed, signal)
      setShown([...after, ...page.items])
      setHasMore(page.hasMore)
    } catch {
      // Ended by a newer search: its answer is not needed.
    } finally {
      if (!signal.aborted) setLoading(false)
    }
  }
  return (
    <Combobox
      label="Place"
      name="place"
      items={shown}
      filter={false}
      loading={loading}
      hasMore={hasMore}
      onSearchChange={(typed, { signal }) => {
        setText(typed)
        load([], typed, signal)
      }}
      onLoadMore={({ signal }) => load(shown, text, signal)}
      renderLoading={() => (
        <>
          <span className="spinner" aria-hidden="true" /> Loading more…
        </>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Combobox } from '@shapeon/vue/combobox'
import { ref, shallowRef } from 'vue'
import { type Place, places, placesAfter } from './data'

const shown = shallowRef<Place[]>(places.slice(0, 20))
const text = ref('')
const loading = ref(false)
const hasMore = ref(true)

// One page of the places with the text, after those already shown.
async function load(after: Place[], typed: string, signal: AbortSignal) {
  loading.value = true
  try {
    const page = await placesAfter(after.length, typed, signal)
    shown.value = [...after, ...page.items]
    hasMore.value = page.hasMore
  } catch {
    // Ended by a newer search: its answer is not needed.
  } finally {
    if (!signal.aborted) loading.value = false
  }
}
function search(typed: string, { signal }: { signal: AbortSignal }) {
  text.value = typed
  load([], typed, signal)
}
</script>

<template>
  <Combobox
    label="Place"
    name="place"
    :items="shown"
    :filter="false"
    :loading="loading"
    :has-more="hasMore"
    @search-change="search"
    @load-more="({ signal }) => load(shown, text, signal)"
  >
    <template #loading><span class="spinner" aria-hidden="true" /> Loading more…</template>
  </Combobox>
</template>
```

### Thousands of items at once

With `virtual`, the list draws only the matches in view and a few around them, with empty space for the rest, so a list of thousands opens and scrolls as fast as a short one. The keyboard still reaches every match: the list scrolls to it, and screen readers hear where it stands among all (`aria-posinset` of `aria-setsize`).

The list needs a height of its own, such as the `max-height` that the [kit](https://shapeon.onlibs.dev/guide/kit) gives it, and every match has one height: it is measured from the first ones drawn, and `itemHeight` in `virtual` (`{ itemHeight: 40 }`) is the guess until then, 36 pixels by default. It works when the list draws its matches itself: the simple component, or `ComboboxContent` without children. Pages and `virtual` go together.

```tsx [React]
<Combobox label="City" items={cities} virtual />
```

```vue [Vue]
<Combobox v-model="city" label="City" :items="cities" virtual />
```

### Leaving without a pick

Esc, or focus leaving the input, puts the selected item's label back. Emptying the input clears the value (`null`). If your change handler refuses a pick, the old label stays.

### Clearing the value

`clearable` shows a button that empties the value and the text, while something is selected. It sits between the input and the button that opens the list, and is named by `clearLabel` (default: the provider's texts, `Clear`). A click closes the list if it is open, and the focus stays in the input. With `multiple` it takes out every tag. A disabled or read-only combobox shows no button.

```tsx [React]
<Combobox label="City" items={cities} value={city} onValueChange={setCity} clearable />
```

```vue [Vue]
<Combobox v-model="city" label="City" :items="cities" clearable />
```

With the parts, put `ComboboxClearTrigger` in `ComboboxControl`, before `ComboboxTrigger`.

### Several values

`multiple` makes the value a list. The picked items show as tags before the input, each with a button that takes it out, and the list stays open after a pick, with the input empty for the next search. A click on a picked item in the list takes it out again. Backspace in the empty input takes out the last tag. Search, results from a server and long lists work as with one value: a picked item stays a tag when the results leave it out.

```tsx [React]
const [towns, setTowns] = useState<number[]>([])

<Combobox label="Towns" multiple items={cities} value={towns} onValueChange={setTowns} />
```

```vue [Vue]
<script setup lang="ts">
const towns = ref<number[]>([])
</script>

<template>
  <Combobox v-model="towns" label="Towns" multiple :items="cities" />
</template>
```

The change handler gets the list of values and `details.items`, the whole items. With the parts, put `ComboboxTags` before the input in `ComboboxControl`: it draws the tags with [`Tag`](https://shapeon.onlibs.dev/components/tag), and nothing without `multiple`. `renderTag` (React) or the `tag` slot (Vue) changes what a tag says. A disabled or read-only combobox shows its tags with no buttons.

### In a form

Give `name`, and the form sends the selected item's `value` through a hidden input, not the text of the input; with `multiple`, each value under the same name. Nothing is sent while nothing is selected. A form reset returns to `defaultValue`, or to the first value of a controlled combobox.

## Accessibility

| Key | Does |
|---|---|
| Typing | Opens the list with the matches. |
| ↓, ↑ | Opens the list, and moves the highlight. |
| Alt + ↓ | Opens the list without moving the highlight. |
| Home, End | In an open list, moves the highlight to the first or last item. |
| Enter | Picks the highlighted item. |
| Esc | Closes the list; the input shows the selected label again. |
| Backspace | With `multiple`, in the empty input: takes out the last tag. |
| Tab | Closes the list and moves on. |

The input is a `combobox`, and the list a `listbox`. Screen readers hear how many results there are, or that there are none, once typing stops (`resultsLabel`, `emptyLabel`). The visible "no results" text is hidden from them, so it is not read twice. The button next to the input opens the list and is not a tab stop; nor is the clear button: emptying the input clears the value too, and with `multiple` Backspace takes out the tags.

With `multiple`, the list is `aria-multiselectable` and picked items are `aria-selected`. Each tag's button is a tab stop before the input, named "Remove" and the tag's words. When a tag goes, the focus moves to the next tag's button, or to the input after the last one.

## Styling

| Part | Element | States |
|---|---|---|
| `combobox-root` | `<div>` | `data-invalid`, `data-readonly` |
| `combobox-label` | `<label>` | `data-disabled`, `data-invalid`, `data-readonly`, `data-required`, `data-focus` |
| `combobox-control` | `<div>`, around the input and buttons | `data-state="open"` / `"closed"`, `data-focus`, `data-disabled`, `data-invalid` |
| `combobox-input` | `<input>` | `data-state`, `data-invalid` |
| `tag`, `tag-label`, `tag-remove` | the tags of `multiple`, in the control before the input (see [Tag](https://shapeon.onlibs.dev/components/tag#styling)) | |
| `combobox-trigger` | `<button>` | `data-state`, `data-disabled`, `data-readonly`, `data-invalid` |
| `combobox-clear-trigger` | `<button>`, with `clearable` | `data-invalid`; `hidden` while nothing is selected, and in a disabled or read-only combobox |
| `combobox-positioner` | `<div>` | |
| `combobox-content` | `<div>`, the list | `data-state`, `data-empty`, `data-loading` |
| `combobox-item` | `<div>` | `data-highlighted`, `data-state="checked"` / `"unchecked"`, `data-disabled` |
| `combobox-item-indicator` | `<span>` | `data-state` |
| `combobox-empty` | `<div>` | |
| `combobox-loading` | `<div>`, while `loading` | |

The list follows the input's width through `--shapeon-anchor-width`, as in [Select](https://shapeon.onlibs.dev/components/select#position-of-the-list).

## API

### Combobox

React:

A whole combobox in one element. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the input, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: ComboboxValue<Item, Multiple>, details: ComboboxChange<Item, Multiple>) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the value was cleared: the input emptied, or a form reset. With `multiple`: the list of values, and `details.items`. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onSearchChange` | `(search: string, details: { signal: AbortSignal; }) => void` | Called with the text that the user types, and with `''` once typing is over: an item is picked, the list closes or focus leaves. For results from a server: load the items for the text, and set `filter={false}`. The signal ends when another text comes: stop the old request. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends with a new search. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `multiple` | `Multiple` | Several values: the value is a list, the picked items show as tags before the input, and the list stays open after a pick. Backspace in the empty input takes out the last one. |
| `value` | `ComboboxValue<Item, Multiple>` | The selected value: `null` for none, or a list with `multiple`. Set it together with the change handler to control it. |
| `defaultValue` | `ComboboxValue<Item, Multiple>` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends the value of the selected item with the form under this name, not the text of the input; with `multiple`, each value under the same name. Nothing is sent while nothing is selected. |
| `placeholder` | `string` | Shown while the input is empty. |
| `filter` | `false \| ((item: Item, search: string) => boolean)` | Which items the typed text finds. Default: those whose label has it, with no difference between capital and small letters, letters with and without marks, or `'` and `ʻ`. `false` shows every item, for results that the app looks up itself (on a server). |
| `loading` | `boolean` | Results are on their way: the list tells screen readers, and the empty part stays hidden. |
| `hasMore` | `boolean` | More results can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `openOnClick` | `boolean` | Opens the list on a click in the input. Default true. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the list. Default: the provider's texts, else `Show suggestions`. |
| `clearLabel` | `string` | The name of the button that clears the value. Default: the provider's texts, else `Clear`. |
| `emptyLabel` | `string` | Shown and said to screen readers when no item matches. Default: the provider's texts, else `No results`. |
| `loadingLabel` | `string` | Said to screen readers while results load. Default: the provider's texts, else `Loading results`. |
| `resultsLabel` | `string` | Said to screen readers once typing stops; `{count}` is the number of items. Default: the provider's texts, else `{count} results`. |
| `virtual` | `VirtualListOption` | Draws only the matches in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `ComboboxContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseComboboxReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `renderItem` | `(item: Item) => ReactNode` | Content of an item. Default: its label. |
| `renderTag` | `(item: Item) => ReactNode` | Content of a tag of `multiple`. Default: the item's label. |
| `renderLoading` | `() => ReactNode` | Shown in the list while results load, such as your spinner. Default: `loadingLabel`. |
| `clearable` | `boolean` | Shows a button that empties the value, while something is selected. Its name is `clearLabel`. |

Vue:

A whole combobox in one element. ARIA attributes, `tabindex`, `autofocus`, `@focus` and `@blur` go to the input, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `ComboboxValue<Item, Multiple>` | The selected value, for `v-model`: `null` for none, or a list with `multiple`. |
| `onUpdate:modelValue` | `(value: ComboboxValue<Item, Multiple>, details: ComboboxChange<Item, Multiple>) => void` | The second argument has the whole item, or the items with `multiple`, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onSearchChange` | `(search: string, details: { signal: AbortSignal; }) => void` | The text that the user types, and `''` once typing is over. For results from a server: load the items for the text, and set `:filter="false"`. The signal ends with the next text. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. The signal ends with a new search. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `filter` | `false \| ((item: Item, search: string) => boolean)` | Which items the typed text finds. Default: those whose label has it, with no difference between capital and small letters, letters with and without marks, or `'` and `ʻ`. `false` shows every item, for results that the app looks up itself (on a server). |
| `defaultValue` | `ComboboxValue<Item, Multiple>` | Selected at first, when `value` is not set. A form reset returns to it. |
| `multiple` | `Multiple` | Several values: the value is a list, the picked items show as tags before the input, and the list stays open after a pick. Backspace in the empty input takes out the last one. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `placeholder` | `string` | Shown while the input is empty. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | Results are on their way: the list tells screen readers, and the empty part stays hidden. |
| `name` | `string` | Sends the value of the selected item with the form under this name, not the text of the input; with `multiple`, each value under the same name. Nothing is sent while nothing is selected. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More results can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `openOnClick` | `boolean` | Opens the list on a click in the input. Default true. |
| `triggerLabel` | `string` | The name of the button that opens the list. Default: the provider's texts, else `Show suggestions`. |
| `clearLabel` | `string` | The name of the button that clears the value. Default: the provider's texts, else `Clear`. |
| `emptyLabel` | `string` | Shown and said to screen readers when no item matches. Default: the provider's texts, else `No results`. |
| `loadingLabel` | `string` | Said to screen readers while results load. Default: the provider's texts, else `Loading results`. |
| `resultsLabel` | `string` | Said to screen readers once typing stops; `{count}` is the number of items. Default: the provider's texts, else `{count} results`. |
| `virtual` | `VirtualListOption` | Draws only the matches in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `ComboboxContent` without children. |
| `api` | `UseComboboxReturn<Item> \| ComboboxApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own. |
| `clearable` | `boolean` | Shows a button that empties the value, while something is selected. Its name is `clearLabel`. |
| `autofocus` | `boolean` | Focuses the input when the page opens. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### ComboboxRoot

Holds the state. Renders a `<div>`, with the hidden inputs that send the value.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: ComboboxValue<Item, Multiple>, details: ComboboxChange<Item, Multiple>) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the value was cleared: the input emptied, or a form reset. With `multiple`: the list of values, and `details.items`. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onSearchChange` | `(search: string, details: { signal: AbortSignal; }) => void` | Called with the text that the user types, and with `''` once typing is over: an item is picked, the list closes or focus leaves. For results from a server: load the items for the text, and set `filter={false}`. The signal ends when another text comes: stop the old request. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends with a new search. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `multiple` | `Multiple` | Several values: the value is a list, the picked items show as tags before the input, and the list stays open after a pick. Backspace in the empty input takes out the last one. |
| `value` | `ComboboxValue<Item, Multiple>` | The selected value: `null` for none, or a list with `multiple`. Set it together with the change handler to control it. |
| `defaultValue` | `ComboboxValue<Item, Multiple>` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends the value of the selected item with the form under this name, not the text of the input; with `multiple`, each value under the same name. Nothing is sent while nothing is selected. |
| `placeholder` | `string` | Shown while the input is empty. |
| `filter` | `false \| ((item: Item, search: string) => boolean)` | Which items the typed text finds. Default: those whose label has it, with no difference between capital and small letters, letters with and without marks, or `'` and `ʻ`. `false` shows every item, for results that the app looks up itself (on a server). |
| `loading` | `boolean` | Results are on their way: the list tells screen readers, and the empty part stays hidden. |
| `hasMore` | `boolean` | More results can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `openOnClick` | `boolean` | Opens the list on a click in the input. Default true. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `triggerLabel` | `string` | The name of the button that opens the list. Default: the provider's texts, else `Show suggestions`. |
| `clearLabel` | `string` | The name of the button that clears the value. Default: the provider's texts, else `Clear`. |
| `emptyLabel` | `string` | Shown and said to screen readers when no item matches. Default: the provider's texts, else `No results`. |
| `loadingLabel` | `string` | Said to screen readers while results load. Default: the provider's texts, else `Loading results`. |
| `resultsLabel` | `string` | Said to screen readers once typing stops; `{count}` is the number of items. Default: the provider's texts, else `{count} results`. |
| `virtual` | `VirtualListOption` | Draws only the matches in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `ComboboxContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseComboboxReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `ComboboxValue<Item, Multiple>` | The selected value, for `v-model`: `null` for none, or a list with `multiple`. |
| `onUpdate:modelValue` | `(value: ComboboxValue<Item, Multiple>, details: ComboboxChange<Item, Multiple>) => void` | The second argument has the whole item, or the items with `multiple`, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onSearchChange` | `(search: string, details: { signal: AbortSignal; }) => void` | The text that the user types, and `''` once typing is over. For results from a server: load the items for the text, and set `:filter="false"`. The signal ends with the next text. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. The signal ends with a new search. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `filter` | `false \| ((item: Item, search: string) => boolean)` | Which items the typed text finds. Default: those whose label has it, with no difference between capital and small letters, letters with and without marks, or `'` and `ʻ`. `false` shows every item, for results that the app looks up itself (on a server). |
| `defaultValue` | `ComboboxValue<Item, Multiple>` | Selected at first, when `value` is not set. A form reset returns to it. |
| `multiple` | `Multiple` | Several values: the value is a list, the picked items show as tags before the input, and the list stays open after a pick. Backspace in the empty input takes out the last one. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `placeholder` | `string` | Shown while the input is empty. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | Results are on their way: the list tells screen readers, and the empty part stays hidden. |
| `name` | `string` | Sends the value of the selected item with the form under this name, not the text of the input; with `multiple`, each value under the same name. Nothing is sent while nothing is selected. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the input and the list, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More results can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `openOnClick` | `boolean` | Opens the list on a click in the input. Default true. |
| `triggerLabel` | `string` | The name of the button that opens the list. Default: the provider's texts, else `Show suggestions`. |
| `clearLabel` | `string` | The name of the button that clears the value. Default: the provider's texts, else `Clear`. |
| `emptyLabel` | `string` | Shown and said to screen readers when no item matches. Default: the provider's texts, else `No results`. |
| `loadingLabel` | `string` | Said to screen readers while results load. Default: the provider's texts, else `Loading results`. |
| `resultsLabel` | `string` | Said to screen readers once typing stops; `{count}` is the number of items. Default: the provider's texts, else `{count} results`. |
| `virtual` | `VirtualListOption` | Draws only the matches in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `ComboboxContent` without children. |
| `api` | `UseComboboxReturn<Item> \| ComboboxApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### ComboboxLabel

React:

The label. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxControl

React:

Around the input and its buttons. The list lines up with it.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxTags

With `multiple`: a tag for each selected item, before the input in `ComboboxControl`, each with a button that takes it out (none while disabled or read-only). Without `multiple`, nothing.

React:

| Prop | Type | Description |
|---|---|---|
| `render` | `(item: Item) => ReactNode` | Content of a tag. Default: the item's label. |

Vue:

No props of its own: it takes the attributes of its element.

### ComboboxInput

React:

The input to type into. It shows the label of the selected item.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxTrigger

React:

The button that opens and closes the list. Tab skips it: the arrow keys open the list.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxClearTrigger

React:

The button that clears the value. Hidden while nothing is selected.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxContent

React:

The list. On the page only while it is open. Without children it shows the matching items, and the empty part when there are none.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxItem

React:

One choice. Without children it shows the label of its item.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item from `matches` that this element shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxItemIndicator

React:

A mark inside the selected item. Hidden in the others.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxEmpty

React:

Shown in the list when no item matches, and none is loading. Without children it shows `emptyLabel`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ComboboxLoading

React:

Shown in the list while results load: put your spinner in it. Without children it shows `loadingLabel`. Screen readers hear `loadingLabel` from the list itself.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useCombobox

React:

The combobox without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"] \| null` | The selected value, `null` for none. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Without `multiple`: selects a value, as a pick in the list would. The change handler is called. |
| `clear` (required) | `() => void` | Empties the choice and the text: the change handler is called with `null`, or `[]`. |
| `values` (required) | `Item["value"][]` | The selected values: with `multiple` all of them, else the one or none. |
| `selected` (required) | `Item[]` | Their items, for the tags of `multiple`, with your extra fields. |
| `removeValue` (required) | `(value: Item["value"]) => void` | With `multiple`: takes one value out, as its tag's remove button does. |
| `multiple` (required) | `boolean` | Whether several values can be chosen (`multiple`). |
| `editable` (required) | `boolean` | Whether the values can be changed now: not disabled, nor read-only. |
| `text` (required) | `string` | The text in the input: what is typed, or the label of the selected item. |
| `matches` (required) | `readonly Item[]` | The items that match the typed text, to render in the list. All of them before typing. |
| `empty` (required) | `boolean` | Whether no item matches, and none is loading: the empty part shows. |
| `loading` (required) | `boolean` | Whether results are on their way (`loading`). |
| `hasMore` (required) | `boolean` | Whether more results can be loaded (`hasMore`). |
| `loadMore` (required) | `() => void` | Asks for the next page now: for a button of your own. It asks again after an error too. |
| `checkMore` (required) | `() => void` | Asks for the next page when the end of the open list is in view. The parts call it after each render. |
| `emptyLabel` (required) | `string` | The default text of the empty part. |
| `loadingLabel` (required) | `string` | The default text of the loading part. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the input and its buttons. The list lines up with it. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when the list draws every match. |
| `highlightedIndex` (required) | `number` | The place of the highlighted item among `matches`, or `undefined`. |
| `contentId` (required) | `string` | The id of the list, which scrolls. |
| `getItemIndicatorProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | Attributes for your item-indicator element. |
| `getEmptyProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your empty element. |
| `getLoadingProps` (required) | `() => HTMLAttributes<HTMLElement>` | Shown while results load: your spinner goes in it. Screen readers hear `loadingLabel` instead. |
| `getHiddenInputProps` (required) | `(value?: Item["value"] \| undefined) => HTMLAttributes<HTMLElement>` | Sends the value with a form. Render it inside the root. With `multiple`, render one for each of `values`, given as the argument. |

Vue:

The combobox without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"] \| null` | The selected value, `null` for none. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Without `multiple`: selects a value, as a pick in the list would. The change handler is called. |
| `clear` (required) | `() => void` | Empties the choice and the text: the change handler is called with `null`, or `[]`. |
| `values` (required) | `Item["value"][]` | The selected values: with `multiple` all of them, else the one or none. |
| `selected` (required) | `Item[]` | Their items, for the tags of `multiple`, with your extra fields. |
| `removeValue` (required) | `(value: Item["value"]) => void` | With `multiple`: takes one value out, as its tag's remove button does. |
| `multiple` (required) | `boolean` | Whether several values can be chosen (`multiple`). |
| `editable` (required) | `boolean` | Whether the values can be changed now: not disabled, nor read-only. |
| `text` (required) | `string` | The text in the input: what is typed, or the label of the selected item. |
| `matches` (required) | `readonly Item[]` | The items that match the typed text, to render in the list. All of them before typing. |
| `empty` (required) | `boolean` | Whether no item matches, and none is loading: the empty part shows. |
| `loading` (required) | `boolean` | Whether results are on their way (`loading`). |
| `hasMore` (required) | `boolean` | Whether more results can be loaded (`hasMore`). |
| `loadMore` (required) | `() => void` | Asks for the next page now: for a button of your own. It asks again after an error too. |
| `checkMore` (required) | `() => void` | Asks for the next page when the end of the open list is in view. The parts call it after each render. |
| `emptyLabel` (required) | `string` | The default text of the empty part. |
| `loadingLabel` (required) | `string` | The default text of the loading part. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the input and its buttons. The list lines up with it. |
| `getInputProps` (required) | `() => HTMLAttributes` | Attributes for your input element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes` | Attributes for your item element. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when the list draws every match. |
| `highlightedIndex` (required) | `number` | The place of the highlighted item among `matches`, or `undefined`. |
| `contentId` (required) | `string` | The id of the list, which scrolls. |
| `getItemIndicatorProps` (required) | `(item: Item) => HTMLAttributes` | Attributes for your item-indicator element. |
| `getEmptyProps` (required) | `() => HTMLAttributes` | Attributes for your empty element. |
| `getLoadingProps` (required) | `() => HTMLAttributes` | Shown while results load: your spinner goes in it. Screen readers hear `loadingLabel` instead. |
| `getHiddenInputProps` (required) | `(value?: Item["value"] \| undefined) => HTMLAttributes` | Sends the value with a form. Render it inside the root. With `multiple`, render one for each of `values`, given as the argument. |
