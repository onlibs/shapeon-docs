# Menu

A list of actions behind a button.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Menu } from '@shapeon/react/menu'
import { useState } from 'react'

const actions = [
  { value: 'rename', label: 'Rename' },
  { value: 'copy', label: 'Make a copy' },
  { value: 'move', label: 'Move', disabled: true },
  { value: 'delete', label: 'Delete' },
]

export function FileActions() {
  const [last, setLast] = useState('')
  return (
    <div className="row">
      <Menu as={Button} items={actions} onSelect={(value) => setLast(String(value))}>
        Actions
      </Menu>
      <output>{last}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Menu } from '@shapeon/vue/menu'
import { ref } from 'vue'

const actions = [
  { value: 'rename', label: 'Rename' },
  { value: 'copy', label: 'Make a copy' },
  { value: 'move', label: 'Move', disabled: true },
  { value: 'delete', label: 'Delete' },
]
const last = ref('')
</script>

<template>
  <div class="row">
    <Menu :as="Button" :items="actions" @select="(value: string | number) => (last = String(value))">
      Actions
    </Menu>
    <output>{{ last }}</output>
  </div>
</template>
```

## When to use

Use `Menu` for actions on something: rename, copy, delete. To choose a value for a form, use [Select](https://shapeon.onlibs.dev/components/select). For a short hint, use [Tooltip](https://shapeon.onlibs.dev/components/tooltip).

## Examples

### Try the options

Choose where the list opens, and copy the code: only what differs from the defaults is written.

### The simple form

The simple `Menu` is the button itself: give `as={Button}` and its content, and there is no second button inside. `items` are actions with `value`, `label`, `disabled` and an `onSelect` of their own; the menu's `onSelect` gets the chosen value after it.

### Groups, checkboxes and radios

With the parts, a menu can have groups with a label, separators, items that toggle (`MenuCheckboxItem`) and items that pick one value (`MenuRadioGroup` and `MenuRadioItem`). Those keep the menu open after a choice.

```tsx [React]
<MenuRoot>
  <MenuTrigger as={Button}>View</MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel>Show</MenuGroupLabel>
      <MenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Grid</MenuCheckboxItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuRadioGroup value={size} onValueChange={setSize}>
      <MenuRadioItem value="small">Small</MenuRadioItem>
      <MenuRadioItem value="large">Large</MenuRadioItem>
    </MenuRadioGroup>
  </MenuContent>
</MenuRoot>
```

```vue [Vue]
<MenuRoot>
  <MenuTrigger :as="Button">View</MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel>Show</MenuGroupLabel>
      <MenuCheckboxItem v-model="grid">Grid</MenuCheckboxItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuRadioGroup v-model="size">
      <MenuRadioItem value="small">Small</MenuRadioItem>
      <MenuRadioItem value="large">Large</MenuRadioItem>
    </MenuRadioGroup>
  </MenuContent>
</MenuRoot>
```

### A menu inside a menu

A `MenuRoot` placed inside `MenuContent` becomes a menu inside it: its `MenuTrigger` is an item of the outer menu.

### On a right click

`MenuContextTrigger` opens the menu on a right click, or a long press, at the pointer.

## Accessibility

| Key | Does |
|---|---|
| Enter, Space, ↓ | On the button: opens the menu at its first item. |
| ↑ | On the button: opens the menu at its last item. |
| ↓, ↑ | Moves through the items. |
| Home, End | Goes to the first or last item. |
| Letters | Goes to the item whose label starts with them. |
| Enter, Space | Chooses the item. |
| →, ← | Opens or closes a menu inside a menu. |
| Esc | Closes the menu; focus goes back to the button. |

The list is a `menu` of `menuitem`s; disabled items are skipped.

## Styling

| Part | Element | States |
|---|---|---|
| `menu-trigger` | `<button>`, or an item for a menu inside a menu | `data-state="open"` / `"closed"` |
| `menu-context-trigger` | `<div>` | |
| `menu-positioner` | `<div>` | |
| `menu-content` | `<div>` | `data-state`, `data-placement` |
| `menu-item` | `<div>`; also the checkbox and radio items | `data-highlighted`, `data-disabled`; `data-state="checked"` / `"unchecked"` on checkbox and radio items |
| `menu-item-indicator` | `<span>` | `data-state` |
| `menu-group`, `menu-group-label` | `<div>` | |
| `menu-separator` | `<div>` | |

## API

### Menu

React:

A whole menu in one element. Written as its trigger: `children`, `as` and every other attribute are those of the button.

| Prop | Type | Description |
|---|---|---|
| `items` (required) | `readonly Item[]` | The actions: `value`, `label`, `disabled`, and an `onSelect` of their own. |
| `onSelect` | `(value: Item["value"], details: { item: Item; }) => void` | Called with the chosen value, after the `onSelect` of the item itself. |
| `renderItem` | `(item: Item) => ReactNode` | Content of an item. Default: its label. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `placement` | `Placement` | Default `bottom-start`. A menu inside a menu opens to the side. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMenuReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

A whole menu in one element. Written as its trigger: the slot, `as` and every other attribute are those of the button.

| Prop | Type | Description |
|---|---|---|
| `items` (required) | `readonly Item[]` | The actions: `value`, `label`, `disabled`, and an `onSelect` of their own. |
| `onSelect` | `(value: Item["value"], details: { item: Item; }) => void` | Called with the chosen value, after the `onSelect` of the item itself. |
| `onUpdate:open` | `(open: boolean) => void` | For `v-model:open`. |
| `placement` | `Placement` | Default `bottom-start`. A menu inside a menu opens to the side. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMenuReturn \| MenuApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### MenuRoot

React:

Holds the state. Renders no element. A `MenuRoot` inside the content of another menu is a submenu: its trigger is an item, and it opens to the side.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `placement` | `Placement` | Default `bottom-start`. A menu inside a menu opens to the side. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMenuReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Not in Vue.

### MenuTrigger

React:

Opens the menu. `as={Button}` draws it as your button. In a submenu it is a `<div>`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuContextTrigger

React:

An area that opens the menu at the pointer, with a right click or a long press. Use it instead of a `MenuTrigger`, not next to one. Give the content an `aria-label`, and offer the same actions elsewhere: nothing shows that the area has a menu.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuContent

React:

The list. On the page only while it is open.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuItem

React:

One action. `as="a"` or `as={Link}` makes it a link.

| Prop | Type | Description |
|---|---|---|
| `onSelect` | `() => void` | Called when the item is chosen, with the pointer or the keyboard. |
| `disabled` | `boolean` | The item cannot be chosen; the keyboard skips it. |
| `closeOnSelect` | `boolean` | Whether the menu closes after a choice. Default true; false for checkboxes and radios. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuCheckboxItem

React:

Turns one thing on or off. The menu stays open, unless `closeOnSelect` is set.

| Prop | Type | Description |
|---|---|---|
| `checked` (required) | `boolean` | Whether the item is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | Called with the new state when the item is chosen. |
| `disabled` | `boolean` | The item cannot be chosen; the keyboard skips it. |
| `closeOnSelect` | `boolean` | Whether the menu closes after a choice. Default true; false for checkboxes and radios. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuGroup

React:

Items that belong together. Name it with a `MenuGroupLabel` or an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuGroupLabel

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuRadioGroup

A group in which one `MenuRadioItem` is chosen.

React:

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `Value \| null` | The chosen value; `null` for none. |
| `onValueChange` | `(value: Value) => void` | Called with the value of the item that is chosen. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Value \| null` | The chosen value, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Value) => void` | Called with the value of the item that is chosen. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### MenuRadioItem

React:

One choice of a `MenuRadioGroup`. The menu stays open, unless `closeOnSelect` is set.

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue` | The value that choosing this item gives the group. |
| `disabled` | `boolean` | The item cannot be chosen; the keyboard skips it. |
| `closeOnSelect` | `boolean` | Whether the menu closes after a choice. Default true; false for checkboxes and radios. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuItemIndicator

React:

A mark inside a checkbox or a radio of the menu. Hidden while it is off.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### MenuSeparator

React:

A line between items.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useMenu

React:

The menu without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the menu is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the menu. |
| `getTriggerProps` (required) | `(options?: { disabled?: boolean \| undefined; }) => HTMLAttributes<HTMLElement>` | `disabled` is for a menu inside a menu: its trigger is an item, not a `<button>`. |
| `getContextTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | An area whose right click or long press opens the menu at the pointer. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getItemProps` (required) | `(item: MenuItemState) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getItemIndicatorProps` (required) | `(item: MenuItemState) => HTMLAttributes<HTMLElement>` | A mark inside a checkbox or a radio of the menu. Hidden while it is off. |
| `getGroupProps` (required) | `(key: string) => HTMLAttributes<HTMLElement>` | Attributes for your group element. |
| `getGroupLabelProps` (required) | `(key: string) => HTMLAttributes<HTMLElement>` | Attributes for your group-label element. |
| `getSeparatorProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your separator element. |

Vue:

The menu without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the menu is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the menu. |
| `getTriggerProps` (required) | `(options?: { disabled?: boolean \| undefined; }) => HTMLAttributes` | `disabled` is for a menu inside a menu: its trigger is an item, not a `<button>`. |
| `getContextTriggerProps` (required) | `() => HTMLAttributes` | An area whose right click or long press opens the menu at the pointer. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getItemProps` (required) | `(item: MenuItemState) => HTMLAttributes` | Attributes for your item element. |
| `getItemIndicatorProps` (required) | `(item: MenuItemState) => HTMLAttributes` | A mark inside a checkbox or a radio of the menu. Hidden while it is off. |
| `getGroupProps` (required) | `(key: string) => HTMLAttributes` | Attributes for your group element. |
| `getGroupLabelProps` (required) | `(key: string) => HTMLAttributes` | Attributes for your group-label element. |
| `getSeparatorProps` (required) | `() => HTMLAttributes` | Attributes for your separator element. |
