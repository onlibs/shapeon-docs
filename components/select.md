# Select

Choose one item from a short list.

React:

```tsx
import { Select } from '@shapeon/react/select'
import { useState } from 'react'
import { cities } from './data'

export function CitySelect() {
  const [city, setCity] = useState<number | null>(2)
  return (
    <div>
      <Select
        label="City"
        name="city"
        placeholder="Choose a city"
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
import { Select } from '@shapeon/vue/select'
import { ref } from 'vue'
import { cities } from './data'

const city = ref<number | null>(2)
</script>

<template>
  <div>
    <Select v-model="city" label="City" name="city" placeholder="Choose a city" :items="cities" />
    <output>value: {{ String(city) }}</output>
  </div>
</template>
```

## When to use

Use `Select` when there are a few to a few dozen choices and only one is picked. With many choices, or when people know what they look for, a list they can type into is faster: [Combobox](https://shapeon.onlibs.dev/components/combobox). With two to five choices that should all be visible, use [RadioGroup](https://shapeon.onlibs.dev/components/radio-group).

## Examples

### Try the options

Choose a city at first, a button that empties it, where the list opens and the state, and copy the code: only what differs from the defaults is written.

### Items

`items` is a list of objects with `value`, `label` and, for a choice that cannot be picked, `disabled`. Keep your own fields: the change handler gives you the whole item as its second argument.

```tsx [React]
<Select
  items={cities}
  value={city}
  onValueChange={(value, { item }) => {
    setCity(value)
    setRegion(item?.region ?? null)
  }}
/>
```

```vue [Vue]
<Select
  v-model="city"
  :items="cities"
  @update:model-value="(value, { item }) => (region = item?.region ?? null)"
/>
```

A number value comes back as a number. `null` means nothing is selected.

### Custom content of the items

Use the parts when an item needs more than its label. `SelectContent` without children shows every item; with children, the items are yours.

React:

```tsx
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '@shapeon/react/select'
import { useState } from 'react'
import { cities } from './data'

export function CityWithRegion() {
  const [city, setCity] = useState<number | null>(null)
  return (
    <SelectRoot items={cities} value={city} onValueChange={setCity} name="city">
      <SelectLabel>City</SelectLabel>
      <SelectTrigger>
        <SelectValue placeholder="Choose a city" />
      </SelectTrigger>
      <SelectContent>
        {cities.map((item) => (
          <SelectItem key={item.value} item={item}>
            {item.label} <small>({item.region})</small>
            <SelectItemIndicator> ✓</SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '@shapeon/vue/select'
import { ref } from 'vue'
import { cities } from './data'

const city = ref<number | null>(null)
</script>

<template>
  <SelectRoot v-model="city" :items="cities" name="city">
    <SelectLabel>City</SelectLabel>
    <SelectTrigger>
      <SelectValue placeholder="Choose a city" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem v-for="item in cities" :key="item.value" :item="item">
        {{ item.label }} <small>({{ item.region }})</small>
        <SelectItemIndicator> ✓</SelectItemIndicator>
      </SelectItem>
    </SelectContent>
  </SelectRoot>
</template>
```

The simple form takes `renderItem` (React) or an `item` slot (Vue) for the same, without the parts.

### Long lists, page by page

Give `hasMore` and `onLoadMore` (`has-more` and `@load-more` in Vue): when the list is scrolled near its end, or its last item is highlighted, the next page is asked for, once per page, as in [Combobox](https://shapeon.onlibs.dev/components/combobox#long-lists-page-by-page). While `loading` is on, the list is busy (`aria-busy`) and the loading part shows under the items: `loadingLabel` (`Loading more`), or your spinner with `renderLoading` (React), the `loading` slot (Vue) or `SelectLoading` among the parts. Screen readers hear `loadingLabel` from a status of the select itself, out of sight and out of the list, so a spinner needs no words.

```tsx [React]
<Select
  label="Spot"
  items={spots}
  loading={loading}
  hasMore={hasMore}
  onLoadMore={({ signal }) => loadNextPage(signal)}
  renderLoading={() => <><Spinner /> Loading more</>}
/>
```

```vue [Vue]
<Select
  v-model="spot"
  label="Spot"
  :items="spots"
  :loading="loading"
  :has-more="hasMore"
  @load-more="({ signal }) => loadNextPage(signal)"
>
  <template #loading><Spinner /> Loading more</template>
</Select>
```

### Thousands of items at once

With `virtual`, the list draws only the items in view and a few around them, with empty space for the rest, so a list of thousands opens and scrolls as fast as a short one. The keyboard still reaches every item: the list scrolls to it, and screen readers hear where it stands among all (`aria-posinset` of `aria-setsize`).

The list needs a height of its own, such as the `max-height` that the [kit](https://shapeon.onlibs.dev/guide/kit) gives it, and every item has one height: it is measured from the first ones drawn, and `itemHeight` in `virtual` (`{ itemHeight: 40 }`) is the guess until then, 36 pixels by default. It works when the list draws its items itself: the simple component, or `SelectContent` without children. Pages and `virtual` go together.

```tsx [React]
<Select label="City" items={cities} virtual />
```

```vue [Vue]
<Select v-model="city" label="City" :items="cities" virtual />
```

### Clearing the choice

`clearable` shows a button that empties the select, while something is selected. It sits over the end of the trigger, before the chevron, and is named by `clearLabel` (default: the provider's texts, `Clear`). A click closes the list if it is open, and the focus goes back to the trigger. A disabled or read-only select shows no button, nor one inside a disabled `<fieldset>`.

```tsx [React]
<Select label="Status" items={statuses} placeholder="Any" clearable />
```

```vue [Vue]
<Select label="Status" :items="statuses" placeholder="Any" clearable />
```

With the parts, put `SelectClearTrigger` next to the trigger in `SelectControl`: a button cannot be inside another.

```vue
<SelectRoot :items="statuses">
  <SelectLabel>Status</SelectLabel>
  <SelectControl>
    <SelectTrigger />
    <SelectClearTrigger />
  </SelectControl>
  <SelectContent />
</SelectRoot>
```

### In a form

Give `name`, and the form sends the selected item's `value`. Nothing is sent while nothing is selected. `required` stops the form until something is selected, and the browser points at the select. A form reset returns to `defaultValue`.

### Inside a Field

Leave out `label` inside a `Field`: the field's label names the select, and a click on it moves focus to the trigger.

```tsx [React]
<Field label="City" description="Where we deliver.">
  <Select name="city" items={cities} />
</Field>
```

```vue [Vue]
<Field label="City" description="Where we deliver.">
  <Select name="city" :items="cities" />
</Field>
```

### Position of the list

The list opens below the trigger and flips when there is no room. `placement` and `offset` change that. Its size follows the trigger through `--shapeon-anchor-width` and `--shapeon-available-height` (see [Styling](https://shapeon.onlibs.dev/guide/styling#popups)).

## Accessibility

With focus on the trigger, while the list is closed:

| Key | Does |
|---|---|
| Enter, Space, ↓, ↑ | Opens the list. |
| ←, → | Selects the previous or next item, without opening. |
| Home, End | Selects the first or last item. |
| Letters | Selects the item whose label starts with them. |

While the list is open:

| Key | Does |
|---|---|
| ↓, ↑ | Moves the highlight. |
| Home, End | Moves the highlight to the first or last item. |
| Enter, Space | Selects the highlighted item and closes the list. |
| Letters | Moves the highlight to the item whose label starts with them. |
| Esc | Closes the list; focus goes back to the trigger. |
| Tab | Closes the list and moves on. |

The trigger is a `combobox` with the selected label as its value, and the list is a `listbox`. Disabled items are skipped.

The clear button comes after the trigger in the tab order, as a plain button: Enter or Space on it empties the select and moves focus back to the trigger.

## Styling

| Part | Element | States |
|---|---|---|
| `select-root` | `<div>` | `data-invalid`, `data-readonly` |
| `select-label` | `<label>` | `data-disabled`, `data-invalid`, `data-readonly`, `data-required` |
| `select-trigger` | `<button>` | `data-state="open"` / `"closed"`, `data-placeholder-shown`, `data-disabled`, `data-invalid`, `data-readonly` |
| `select-value` | `<span>` | `data-disabled`, `data-invalid`, `data-focus` |
| `select-control` | `<div>` around the trigger and the clear button, with `clearable` | `data-state`, `data-focus`, `data-disabled`, `data-invalid` |
| `select-clear-trigger` | `<button>` | `data-invalid`; `hidden` while nothing is selected, and in a disabled or read-only select |
| `select-positioner` | `<div>` | |
| `select-content` | `<div>` | `data-state` |
| `select-item` | `<div>` | `data-highlighted`, `data-state="checked"` / `"unchecked"`, `data-disabled` |
| `select-item-indicator` | `<span>` | `data-state`; `hidden` unless its item is selected |
| `select-loading` | `<div>`, in the list while `loading` | |
| `select-status` | `<span role="status">`, out of sight | |

## API

### Select

React:

A whole select in one element. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the selection was cleared, for example by a form reset. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends when the list goes away. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `Item["value"] \| null` | The selected value, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends the value with the form under this name. Nothing is sent while nothing is selected. |
| `autoComplete` | `string` | A hint for the browser's autofill, as on `<select>`: `country`, `address-level2`… |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `clearLabel` | `string` | The name of the button that empties the choice. Default: the provider's texts, else `Clear`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `SelectContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseSelectReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `placeholder` | `ReactNode` | Shown while nothing is selected. |
| `clearable` | `boolean` | Shows a button that empties the choice, while something is selected. Its name is `clearLabel`. |
| `renderItem` | `(item: Item) => ReactNode` | Content of an item. Default: its label. |
| `renderLoading` | `() => ReactNode` | Shown in the list while more items load, such as your spinner. Default: `loadingLabel`. |

Vue:

A whole select in one element. ARIA attributes, `tabindex`, `autofocus`, `@focus` and `@blur` go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Item["value"] \| null` | The selected value, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | The second argument has the whole item, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `name` | `string` | Sends the value with the form under this name. Nothing is sent while nothing is selected. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `clearLabel` | `string` | The name of the button that empties the choice. Default: the provider's texts, else `Clear`. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `SelectContent` without children. |
| `autocomplete` | `string` | A hint for the browser's autofill, as on `<select>`: `country`, `address-level2`… |
| `api` | `UseSelectReturn<Item> \| SelectApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own. |
| `placeholder` | `string` | Shown while nothing is selected. |
| `clearable` | `boolean` | Shows a button that empties the choice, while something is selected. Its name is `clearLabel`. |
| `autofocus` | `boolean` | Focuses the trigger when the page opens. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### SelectRoot

Holds the state. Renders a `<div>` around the label and the trigger.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the selection was cleared, for example by a form reset. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends when the list goes away. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `Item["value"] \| null` | The selected value, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends the value with the form under this name. Nothing is sent while nothing is selected. |
| `autoComplete` | `string` | A hint for the browser's autofill, as on `<select>`: `country`, `address-level2`… |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `clearLabel` | `string` | The name of the button that empties the choice. Default: the provider's texts, else `Clear`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `SelectContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseSelectReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Item["value"] \| null` | The selected value, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | The second argument has the whole item, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `name` | `string` | Sends the value with the form under this name. Nothing is sent while nothing is selected. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `clearLabel` | `string` | The name of the button that empties the choice. Default: the provider's texts, else `Clear`. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `SelectContent` without children. |
| `autocomplete` | `string` | A hint for the browser's autofill, as on `<select>`: `country`, `address-level2`… |
| `api` | `UseSelectReturn<Item> \| SelectApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### SelectLabel

React:

The label. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectTrigger

React:

The button that shows the value and opens the list.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectControl

React:

Holds `SelectTrigger` and `SelectClearTrigger`, so the button can sit over the trigger's end.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectClearTrigger

React:

The button that empties the choice and gives the focus back to the trigger. Hidden while nothing is selected, and in a disabled or read-only select. Put it next to the trigger, in `SelectControl`: a button cannot be inside another.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectValue

React:

The label of the selected item, or the placeholder.

| Prop | Type | Description |
|---|---|---|
| `placeholder` | `ReactNode` | Shown while nothing is selected. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectContent

React:

The list. On the page only while it is open. Without children it shows every item.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectItem

React:

One choice. Without children it shows the label of its item.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item from `items` that this element shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectItemIndicator

React:

A mark inside the selected item. Hidden in the others.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SelectLoading

React:

Shown in the list while more items load: put your spinner in it. Without children it shows `loadingLabel`. Screen readers hear `loadingLabel` from the select's own status instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useSelect

React:

The select without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"] \| null` | The selected value; `null` also while its item is not in `items` yet. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Selects a value, as a click on its item would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the choice: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getValueProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your value element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Holds the trigger and the clear button, so the button can sit over the trigger's end. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | The button that empties the choice, closes the list and gives the focus back to the trigger. Put it next to the trigger, not in it. Hidden while nothing is selected, and in a disabled or read-only select. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `loading` (required) | `boolean` | Whether more items are on their way (`loading`). |
| `hasMore` (required) | `boolean` | Whether more items can be loaded (`hasMore`). |
| `loadMore` (required) | `() => void` | Asks for the next page now: for a button of your own. It asks again after an error too. |
| `checkMore` (required) | `() => void` | Asks for the next page when the end of the open list is in view. The parts call it after each render. |
| `loadingLabel` (required) | `string` | The default text of the loading part. |
| `getLoadingProps` (required) | `() => HTMLAttributes<HTMLElement>` | Shown in the list while more items load: your spinner goes in it. Not for screen readers. |
| `statusText` (required) | `string` | What screen readers hear now: `loadingLabel` while more items load, else nothing. |
| `getStatusProps` (required) | `() => HTMLAttributes<HTMLElement>` | A status out of sight, on the page all the time and out of the list: screen readers say its `statusText` when more items start to load. Render it inside the root. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getItemIndicatorProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | Attributes for your item-indicator element. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when the list draws every item. |
| `highlightedIndex` (required) | `number` | The place of the highlighted item among `items`, or `undefined`. |
| `contentId` (required) | `string` | The id of the list, which scrolls. |
| `getHiddenSelectProps` (required) | `() => HTMLAttributes<HTMLElement>` | A hidden native `<select>` that sends the value with a form. Render it inside the root. |
| `hiddenOptions` (required) | `{ value: string; label: string; selected: boolean; }[]` | The `<option>` elements of the hidden select. |

Vue:

The select without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"] \| null` | The selected value; `null` also while its item is not in `items` yet. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Selects a value, as a click on its item would: the change handler is called. |
| `clear` (required) | `() => void` | Empties the choice: the change handler is called with `null`. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getValueProps` (required) | `() => HTMLAttributes` | Attributes for your value element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Holds the trigger and the clear button, so the button can sit over the trigger's end. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | The button that empties the choice, closes the list and gives the focus back to the trigger. Put it next to the trigger, not in it. Hidden while nothing is selected, and in a disabled or read-only select. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `loading` (required) | `boolean` | Whether more items are on their way (`loading`). |
| `hasMore` (required) | `boolean` | Whether more items can be loaded (`hasMore`). |
| `loadMore` (required) | `() => void` | Asks for the next page now: for a button of your own. It asks again after an error too. |
| `checkMore` (required) | `() => void` | Asks for the next page when the end of the open list is in view. The parts call it after each render. |
| `loadingLabel` (required) | `string` | The default text of the loading part. |
| `getLoadingProps` (required) | `() => HTMLAttributes` | Shown in the list while more items load: your spinner goes in it. Not for screen readers. |
| `statusText` (required) | `string` | What screen readers hear now: `loadingLabel` while more items load, else nothing. |
| `getStatusProps` (required) | `() => HTMLAttributes` | A status out of sight, on the page all the time and out of the list: screen readers say its `statusText` when more items start to load. Render it inside the root. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes` | Attributes for your item element. |
| `getItemIndicatorProps` (required) | `(item: Item) => HTMLAttributes` | Attributes for your item-indicator element. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when the list draws every item. |
| `highlightedIndex` (required) | `number` | The place of the highlighted item among `items`, or `undefined`. |
| `contentId` (required) | `string` | The id of the list, which scrolls. |
| `getHiddenSelectProps` (required) | `() => HTMLAttributes` | A hidden native `<select>` that sends the value with a form. Render it inside the root. |
| `hiddenOptions` (required) | `{ value: string; label: string; selected: boolean; }[]` | The `<option>` elements of the hidden select. |
