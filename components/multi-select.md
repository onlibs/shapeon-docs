# MultiSelect

Choose several items from a list.

React:

```tsx
import { MultiSelect } from '@shapeon/react/multi-select'
import { useState } from 'react'
import { days } from './data'

export function WorkDays() {
  const [picked, setPicked] = useState<number[]>([1, 3])
  return (
    <div>
      <MultiSelect
        label="Work days"
        name="days"
        placeholder="Choose days"
        items={days}
        value={picked}
        onValueChange={setPicked}
      />
      <output>value: {JSON.stringify(picked)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { MultiSelect } from '@shapeon/vue/multi-select'
import { ref } from 'vue'
import { days } from './data'

const picked = ref<number[]>([1, 3])
</script>

<template>
  <div>
    <MultiSelect v-model="picked" label="Work days" name="days" placeholder="Choose days" :items="days" />
    <output>value: {{ JSON.stringify(picked) }}</output>
  </div>
</template>
```

## When to use

Use `MultiSelect` when several of a few dozen choices can be picked and the page has no room to show them all. With a handful of choices that should all stay visible, use [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group). For one choice, use [Select](https://shapeon.onlibs.dev/components/select).

## Examples

### The value

The value is a list of the `value`s of the selected `items`, always in the order of `items`, whatever order they were picked in. A number stays a number. Nothing selected is `[]`. The change handler gives the selected items, with your own fields, as its second argument.

A value whose item is not in `items` yet, such as one from a server list that is still loading, is kept: it stays at the end of the value after other changes, but is not shown on the trigger.

### Picking

The list stays open after each pick, so that several can be picked at once. Esc, Tab or a click outside closes it. The trigger shows the labels of the selected items, joined with commas, or the placeholder.

The simple form takes `renderItem` (React) or an `item` slot (Vue) for the content of the items. For your own markup, use the parts, as in [Select](https://shapeon.onlibs.dev/components/select#custom-content-of-the-items).

### Long lists, page by page

Give `hasMore` and `onLoadMore` (`has-more` and `@load-more` in Vue): when the list is scrolled near its end, or its last item is highlighted, the next page is asked for, once per page, as in [Combobox](https://shapeon.onlibs.dev/components/combobox#long-lists-page-by-page). While `loading` is on, the list is busy (`aria-busy`) and the loading part shows under the items: `loadingLabel` (`Loading more`), or your spinner with `renderLoading` (React), the `loading` slot (Vue) or `MultiSelectLoading` among the parts. Screen readers hear `loadingLabel` from a status of the select itself, out of sight and out of the list, so a spinner needs no words.

```tsx [React]
<MultiSelect
  label="Spot"
  items={spots}
  loading={loading}
  hasMore={hasMore}
  onLoadMore={({ signal }) => loadNextPage(signal)}
  renderLoading={() => <><Spinner /> Loading more</>}
/>
```

```vue [Vue]
<MultiSelect
  v-model="spot"
  label="Spot"
  :items="spots"
  :loading="loading"
  :has-more="hasMore"
  @load-more="({ signal }) => loadNextPage(signal)"
>
  <template #loading><Spinner /> Loading more</template>
</MultiSelect>
```

### Thousands of items at once

With `virtual`, the list draws only the items in view and a few around them, with empty space for the rest, so a list of thousands opens and scrolls as fast as a short one. The keyboard still reaches every item: the list scrolls to it, and screen readers hear where it stands among all (`aria-posinset` of `aria-setsize`).

The list needs a height of its own, such as the `max-height` that the [kit](https://shapeon.onlibs.dev/guide/kit) gives it, and every item has one height: it is measured from the first ones drawn, and `itemHeight` in `virtual` (`{ itemHeight: 40 }`) is the guess until then, 36 pixels by default. It works when the list draws its items itself: the simple component, or `MultiSelectContent` without children. Pages and `virtual` go together.

```tsx [React]
<MultiSelect label="City" items={cities} virtual />
```

```vue [Vue]
<MultiSelect v-model="city" label="City" :items="cities" virtual />
```

### In a form

Give `name`, and the form sends every selected value under it (`days=1&days=3`), through a hidden `<select multiple>`. `required` stops the form until at least one item is selected, and the browser points at the trigger. A form reset returns to `defaultValue`, or to the first value of a controlled select. If your change handler refuses a pick, the old selection stays.

### Inside a Field

Leave out `label` inside a `Field`: the field's label names the trigger, and a click on it moves focus there.

## Accessibility

With focus on the trigger, while the list is closed:

| Key | Does |
|---|---|
| Enter, Space, ↓, ↑ | Opens the list. |

Unlike in Select, arrows, Home, End and letters do not change the value of a closed list: with several values, there is no "next" one.

While the list is open:

| Key | Does |
|---|---|
| ↓, ↑ | Moves the highlight. |
| Home, End | Moves the highlight to the first or last item. |
| Enter, Space | Selects the highlighted item, or takes it out. The list stays open. |
| Letters | Moves the highlight to the item whose label starts with them. |
| Esc | Closes the list; focus goes back to the trigger. |
| Tab | Closes the list and moves on. |

The trigger is a `combobox`, and the list a `listbox` that says it takes several items (`aria-multiselectable`). Disabled items are skipped.

## Styling

| Part | Element | States |
|---|---|---|
| `multi-select-root` | `<div>` | `data-invalid`, `data-readonly` |
| `multi-select-label` | `<label>` | `data-disabled`, `data-invalid`, `data-readonly`, `data-required` |
| `multi-select-trigger` | `<button>` | `data-state="open"` / `"closed"`, `data-placeholder-shown`, `data-disabled`, `data-invalid`, `data-readonly` |
| `multi-select-value` | `<span>` | `data-disabled`, `data-invalid`, `data-focus` |
| `multi-select-positioner` | `<div>` | |
| `multi-select-content` | `<div>` | `data-state` |
| `multi-select-item` | `<div>` | `data-highlighted`, `data-state="checked"` / `"unchecked"`, `data-disabled` |
| `multi-select-item-indicator` | `<span>` | `data-state`; `hidden` unless its item is selected |
| `multi-select-loading` | `<div>`, in the list while `loading` | |
| `multi-select-status` | `<span role="status">`, out of sight | |

The list follows the trigger's width through `--shapeon-anchor-width`, as in [Select](https://shapeon.onlibs.dev/components/select#position-of-the-list).

## API

### MultiSelect

React:

A whole multi-select in one element. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: { items: Item[]; }) => void` | Called with the new values, in the order of `items`; `details.items` are the whole items, with your extra fields. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends when the list goes away. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `readonly Item["value"][]` | The selected values. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Item["value"][]` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends each selected value with the form under this name. Nothing is sent while none is. |
| `autoComplete` | `string` | A hint for the browser's autofill, as on `<select>`. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `MultiSelectContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMultiSelectReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `placeholder` | `ReactNode` | Shown while nothing is selected. |
| `renderItem` | `(item: Item) => ReactNode` | Content of an item. Default: its label. |
| `renderLoading` | `() => ReactNode` | Shown in the list while more items load, such as your spinner. Default: `loadingLabel`. |

Vue:

A whole multi-select in one element. ARIA attributes, `tabindex`, `autofocus`, `@focus` and `@blur` go to the trigger, the rest to the element around it.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The selected values, for `v-model`, in the order of `items`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: { items: Item[]; }) => void` | The second argument has the whole items, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `readonly Item["value"][]` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `name` | `string` | Sends each selected value with the form under this name. Nothing is sent while none is. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `MultiSelectContent` without children. |
| `autocomplete` | `string` | A hint for the browser's autofill, as on `<select>`. |
| `api` | `UseMultiSelectReturn<Item> \| MultiSelectApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own. |
| `placeholder` | `string` | Shown while nothing is selected. |
| `autofocus` | `boolean` | Focuses the trigger when the page opens. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### MultiSelectRoot

Holds the state. Renders a `<div>` around the label and the trigger.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: { items: Item[]; }) => void` | Called with the new values, in the order of `items`; `details.items` are the whole items, with your extra fields. |
| `onOpenChange` | `(open: boolean) => void` | Called when the list opens or closes. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | Called for the next page while `hasMore`, when the list is scrolled near its end or its last item is highlighted; once per page. The signal ends when the list goes away. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `readonly Item["value"][]` | The selected values. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Item["value"][]` | Selected at first, when `value` is not set. A form reset returns to it. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `name` | `string` | Sends each selected value with the form under this name. Nothing is sent while none is. |
| `autoComplete` | `string` | A hint for the browser's autofill, as on `<select>`. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `MultiSelectContent` without children. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMultiSelectReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The selected values, for `v-model`, in the order of `items`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: { items: Item[]; }) => void` | The second argument has the whole items, with your extra fields. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `onLoadMore` | `(details: { signal: AbortSignal; }) => void` | The next page, while `has-more`, near the end of the list. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `readonly Item["value"][]` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `loading` | `boolean` | More items are on their way: the loading part shows, and the list is busy. |
| `name` | `string` | Sends each selected value with the form under this name. Nothing is sent while none is. |
| `open` | `boolean` | Whether the list is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `SelectPlacement` | Default `bottom-start`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `hasMore` | `boolean` | More items can be loaded: when the list is scrolled near its end, or its last item is highlighted, the adapter's `onLoadMore` is called for the next page. |
| `loadingLabel` | `string` | Shown and said while more items load. Default: the provider's texts, else `Loading more`. |
| `virtual` | `VirtualListOption` | Draws only the items in view and a few around them, for lists of thousands. The list needs a height of its own (`max-height`, as the kit gives it); items have one height. `itemHeight` is the guess until an item is measured. Works when the list draws its items itself: the simple component, or `MultiSelectContent` without children. |
| `autocomplete` | `string` | A hint for the browser's autofill, as on `<select>`. |
| `api` | `UseMultiSelectReturn<Item> \| MultiSelectApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### MultiSelectLabel

React:

The label. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectTrigger

React:

The button that shows the selected labels and opens the list.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectValue

React:

The labels of the selected items, joined with commas, or the placeholder.

| Prop | Type | Description |
|---|---|---|
| `placeholder` | `ReactNode` | Shown while nothing is selected. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectContent

React:

The list. On the page only while it is open. Without children it shows every item.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectItem

React:

One choice. Without children it shows the label of its item.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item from `items` that this element shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectItemIndicator

React:

A mark inside each selected item. Hidden in the others.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MultiSelectLoading

React:

Shown in the list while more items load: put your spinner in it. Without children it shows `loadingLabel`. Screen readers hear `loadingLabel` from the select's own status instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useMultiSelect

React:

The multi-select without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"][]` | The selected values whose items are in `items`, in their order. |
| `items` (required) | `Item[]` | The selected items, with your extra fields, in the order of `items`. |
| `setValue` (required) | `(value: readonly Item["value"][]) => void` | Selects these values and no others: the change handler is called. |
| `remove` (required) | `(value: Item["value"]) => void` | Takes one value out of the selection, as a remove button of a tag would; the others stay. |
| `clear` (required) | `() => void` | Empties the selection: the change handler is called with `[]`. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getValueProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your value element. |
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
| `getHiddenSelectProps` (required) | `() => HTMLAttributes<HTMLElement>` | A hidden native `<select multiple>` that sends the values with a form. Render it inside the root. |
| `hiddenOptions` (required) | `{ value: string; label: string; selected: boolean; }[]` | The `<option>` elements of the hidden select. |

Vue:

The multi-select without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the list is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the list. |
| `value` (required) | `Item["value"][]` | The selected values whose items are in `items`, in their order. |
| `items` (required) | `Item[]` | The selected items, with your extra fields, in the order of `items`. |
| `setValue` (required) | `(value: readonly Item["value"][]) => void` | Selects these values and no others: the change handler is called. |
| `remove` (required) | `(value: Item["value"]) => void` | Takes one value out of the selection, as a remove button of a tag would; the others stay. |
| `clear` (required) | `() => void` | Empties the selection: the change handler is called with `[]`. |
| `focus` (required) | `() => void` | Moves the focus to the trigger. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getValueProps` (required) | `() => HTMLAttributes` | Attributes for your value element. |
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
| `getHiddenSelectProps` (required) | `() => HTMLAttributes` | A hidden native `<select multiple>` that sends the values with a form. Render it inside the root. |
| `hiddenOptions` (required) | `{ value: string; label: string; selected: boolean; }[]` | The `<option>` elements of the hidden select. |
