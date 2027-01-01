# Kanban

A board of columns with cards: drag a card to its place, or a column along the board, or move them with the keys from their handles. Lanes split the board into rows, such as teams or people.

React:

```tsx
import { Kanban, type KanbanColumnValue } from '@shapeon/react/kanban'
import { useState } from 'react'

const stages = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const work = [
  { value: 'call', label: 'Call the bank', column: 'todo' },
  { value: 'report', label: 'Write the report', column: 'todo' },
  { value: 'meet', label: 'Team meeting', column: 'doing' },
  { value: 'mail', label: 'Answer the mail', column: 'done' },
]

export function Sprint() {
  const [board, setBoard] = useState<KanbanColumnValue[]>()
  return (
    <>
      <Kanban label="Sprint" columns={stages} cards={work} value={board} onValueChange={setBoard} />
      <p>{board ? `${board[0]?.cards.length ?? 0} to do` : 'Not moved yet'}</p>
    </>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Kanban, type KanbanColumnValue } from '@shapeon/vue/kanban'
import { ref } from 'vue'

const stages = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const work = [
  { value: 'call', label: 'Call the bank', column: 'todo' },
  { value: 'report', label: 'Write the report', column: 'todo' },
  { value: 'meet', label: 'Team meeting', column: 'doing' },
  { value: 'mail', label: 'Answer the mail', column: 'done' },
]
const board = ref<KanbanColumnValue[]>()
</script>

<template>
  <Kanban v-model="board" label="Sprint" :columns="stages" :cards="work" />
  <p>{{ board ? `${board[0]?.cards.length ?? 0} to do` : 'Not moved yet' }}</p>
</template>
```

## When to use

Use `Kanban` when work moves through stages: tasks of a sprint, orders from new to delivered, candidates of a hiring. The column of a card is its state, and its place in the column is its priority. For one list put in order, use [SortableList](https://shapeon.onlibs.dev/components/sortable-list); for rows to sort and filter, use a [DataTable](https://shapeon.onlibs.dev/components/data-table).

## Examples

### Try the options

Lock the board and copy the code: only what differs from the defaults is written.

### The board is yours

`columns` are the columns, `cards` the cards; each card names its `column`. `value` (React) or `v-model` (Vue) is the board: the columns in order, each with the values of its cards in order, as `{ column, cards }`. The board does not change your data: while a card is dragged it only shows where the card would go, and once it is put down it calls `onValueChange` with the new board. The second argument has `columns`, the columns with their cards as items, and `move`:

- for a card, `type: 'card'`, its `value` and `item`, and the place it came `from` and went `to`, each as `{ column, index }` with the index from 0;
- for a column, `type: 'column'`, its `value` and `item`, and its places `from` and `to`.

Without a value the board keeps its own, from `defaultValue` or the order of `columns` and `cards`. Columns the value leaves out come after it; a card it does not place goes to the end of its own `column`; values that no column or card has are left out. So a card added to `cards` shows at the end of its column until it has a place.

### Dragging

A card is dragged by its handle, or by any part of it but its own controls; a column by its handle, or by its header. A mouse or a pen starts the drag once it moves a few pixels. A finger on a handle drags at once; a finger elsewhere holds still for a moment first, so the page still scrolls under it. A copy follows the pointer; the column a card would go to is marked with `data-over`. Escape puts it back.

Near an edge of the board, or of a column that scrolls its cards, they scroll on by themselves.

### Limits and rules

A column with `limit` takes no more cards from other columns once it holds that many: a drag and the keys pass over it, and `isFull` and `data-full` tell it. Its count shows "2 / 3".

`canMove` is asked for each place a card or a column could go to, with the same `move` as above. A place it refuses is passed over. `disabled` on a card keeps it in its place; on a column, it keeps its cards and takes none; on the board, it locks all.

### Saving a move

`onMove` is called once a move is shown. When it gives back a promise, the card or the column is marked with `data-pending` and cannot be moved again until the promise settles. If the promise fails, the board puts it back where it was, calls `onValueChange` with `move: null`, and says so aloud. A card goes back while it is still in the column the move put it in; a column, while it is still in the place the move put it in; otherwise the later move stays. Putting back does not look at `limit`: it shows what your app holds. So a board can show a move at once and save it in the background:

```ts
onMove: (move) => api.saveMove(move) // a failed request puts the card back
```

### Collapsed columns

The toggle in a column's header hides its cards. `collapsed` (React, with `onCollapsedChange`) or `v-model:collapsed` (Vue) are the values of the collapsed columns; `defaultCollapsed` the ones at first. A card dragged or moved to a collapsed column goes to its end.

### Lanes

`lanes` are rows across the board, such as teams or people. Each card names its `lane`, and each column has a part in every lane.

React:

```tsx
import { Kanban, type KanbanColumnValue } from '@shapeon/react/kanban'
import { useState } from 'react'

const stages = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 3 },
  { value: 'done', label: 'Done' },
]
const teams = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Build' },
]
const work = [
  { value: 'logo', label: 'Draw the logo', column: 'todo', lane: 'design' },
  { value: 'menu', label: 'Lay out the menu', column: 'doing', lane: 'design' },
  { value: 'login', label: 'Sign-in page', column: 'todo', lane: 'build' },
  { value: 'search', label: 'Search', column: 'doing', lane: 'build' },
  { value: 'deploy', label: 'Deploy', column: 'done', lane: 'build' },
]

export function TeamBoard() {
  const [board, setBoard] = useState<KanbanColumnValue[]>()
  const done = board
    ?.filter((part) => part.column === 'done')
    .reduce((count, part) => count + part.cards.length, 0)
  return (
    <>
      <Kanban
        label="Release"
        columns={stages}
        cards={work}
        lanes={teams}
        value={board}
        onValueChange={setBoard}
      />
      <p>{done === undefined ? 'Not moved yet' : `${done} done`}</p>
    </>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Kanban, type KanbanColumnValue } from '@shapeon/vue/kanban'
import { computed, ref } from 'vue'

const stages = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 3 },
  { value: 'done', label: 'Done' },
]
const teams = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Build' },
]
const work = [
  { value: 'logo', label: 'Draw the logo', column: 'todo', lane: 'design' },
  { value: 'menu', label: 'Lay out the menu', column: 'doing', lane: 'design' },
  { value: 'login', label: 'Sign-in page', column: 'todo', lane: 'build' },
  { value: 'search', label: 'Search', column: 'doing', lane: 'build' },
  { value: 'deploy', label: 'Deploy', column: 'done', lane: 'build' },
]
const board = ref<KanbanColumnValue[]>()
const done = computed(() =>
  board.value
    ?.filter((part) => part.column === 'done')
    .reduce((count, part) => count + part.cards.length, 0),
)
</script>

<template>
  <Kanban v-model="board" label="Release" :columns="stages" :cards="work" :lanes="teams" />
  <p>{{ done === undefined ? 'Not moved yet' : `${done} done` }}</p>
</template>
```

The value then has one entry for each lane's part of each column, `{ column, lane, cards }`, lane after lane. The columns keep one order in every lane: a column dragged along the board moves in all of them. A card whose lane is not in `lanes` is left out, as is one whose column is not in `columns`. `onValueChange` also gets `lanes`: each lane with its parts of the columns, with the items.

A card dragged over another lane goes to that lane's part of the column under the pointer; `data-over` marks the lane and the part. With the keys, ↓ past the last card of a part goes on to the top of the same column in the lane below, and ↑ past the first goes to the end of the lane above. `move.from` and `move.to` then also have the `lane`.

A `limit` counts a column's cards in all its lanes. A card that only changes lanes stays in its column, so a full column does not stop it. `disabled` on a lane keeps its cards and takes none.

The toggle in a lane's header hides its cards. `collapsedLanes` (React, with `onCollapsedLanesChange`) or `v-model:collapsedLanes` (Vue) are the values of the collapsed lanes; `defaultCollapsedLanes` the ones at first. A collapsed column hides its part in every lane.

### Columns of many cards

`virtual` draws only the cards in view in each column, and a few around them, with empty space for the rest: a column of thousands of cards scrolls and drags as fast as a short one. It is `true`, or `{ itemHeight, overscan }`, as in Select.

React:

```tsx
import { Kanban, type KanbanColumnValue } from '@shapeon/react/kanban'
import { useState } from 'react'

const stages = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'doing', label: 'Doing' },
  { value: 'done', label: 'Done' },
]
const tickets = Array.from({ length: 500 }, (_, at) => ({
  value: `t${at + 1}`,
  label: `Ticket ${at + 1}`,
  column: 'backlog',
}))

export function LongBacklog() {
  const [board, setBoard] = useState<KanbanColumnValue[]>()
  const doing = board?.find((part) => part.column === 'doing')?.cards.length ?? 0
  return (
    <>
      <Kanban
        label="Support"
        columns={stages}
        cards={tickets}
        value={board}
        onValueChange={setBoard}
        virtual
      />
      <p>{doing} in progress</p>
    </>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Kanban, type KanbanColumnValue } from '@shapeon/vue/kanban'
import { computed, ref } from 'vue'

const stages = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'doing', label: 'Doing' },
  { value: 'done', label: 'Done' },
]
const tickets = Array.from({ length: 500 }, (_, at) => ({
  value: `t${at + 1}`,
  label: `Ticket ${at + 1}`,
  column: 'backlog',
}))
const board = ref<KanbanColumnValue[]>()
const doing = computed(
  () => board.value?.find((part) => part.column === 'doing')?.cards.length ?? 0,
)
</script>

<template>
  <Kanban v-model="board" label="Support" :columns="stages" :cards="tickets" virtual />
  <p>{{ doing }} in progress</p>
</template>
```

All cards are then one height: the board measures it from the first cards drawn, `itemHeight` (36 px by default) until then; the kit keeps a card's text on one line. Each list then scrolls on its own: it gets `max-block-size: var(--shapeon-kanban-height, 32rem)` and `overflow-y: auto` inline, kit or not, so set the variable for another height. With lanes, each lane's part of a column scrolls too. The card being moved, and the one with the focus, are always drawn, so the focus stays when the list scrolls. Each card has `aria-posinset` and `aria-setsize`, so a screen reader still says "card 57 of 1000".

`KanbanColumnContent` and `KanbanCellContent` draw their cards themselves when they have no children; give them `renderCard` (React) or a `card` slot (Vue) for the content of a card. A list given its own children draws them all.

### Moving several cards

With `multiple`, cards can be picked and moved together. Ctrl or Command and a click picks a card or lets it go; Shift and a click picks the cards between it and the last one picked, in the same part of a column. On a handle, Shift Space picks the card or lets it go, and Escape on the board lets them all go. A picked card has `data-selected`, and its handle says so: "Move card Write the report, selected".

React:

```tsx
import { Kanban, type KanbanColumnValue } from '@shapeon/react/kanban'
import { useState } from 'react'

const stages = [
  { value: 'new', label: 'New' },
  { value: 'week', label: 'This week' },
  { value: 'later', label: 'Later' },
]
const issues = [
  { value: 'i1', label: 'Login fails on Safari', column: 'new' },
  { value: 'i2', label: 'Export cuts long names', column: 'new' },
  { value: 'i3', label: 'Typo on the price page', column: 'new' },
  { value: 'i4', label: 'Slow search with filters', column: 'new' },
  { value: 'i5', label: 'Dark mode in emails', column: 'later' },
]

export function Triage() {
  const [board, setBoard] = useState<KanbanColumnValue[]>()
  const [selected, setSelected] = useState<string[]>([])
  return (
    <>
      <Kanban
        label="Triage"
        columns={stages}
        cards={issues}
        value={board}
        onValueChange={setBoard}
        multiple
        selected={selected}
        onSelectedChange={setSelected}
      />
      <p>{selected.length} selected</p>
    </>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Kanban, type KanbanColumnValue } from '@shapeon/vue/kanban'
import { ref } from 'vue'

const stages = [
  { value: 'new', label: 'New' },
  { value: 'week', label: 'This week' },
  { value: 'later', label: 'Later' },
]
const issues = [
  { value: 'i1', label: 'Login fails on Safari', column: 'new' },
  { value: 'i2', label: 'Export cuts long names', column: 'new' },
  { value: 'i3', label: 'Typo on the price page', column: 'new' },
  { value: 'i4', label: 'Slow search with filters', column: 'new' },
  { value: 'i5', label: 'Dark mode in emails', column: 'later' },
]
const board = ref<KanbanColumnValue[]>()
const selected = ref<string[]>([])
</script>

<template>
  <Kanban
    v-model="board"
    v-model:selected="selected"
    label="Triage"
    :columns="stages"
    :cards="issues"
    multiple
  />
  <p>{{ selected.length }} selected</p>
</template>
```

A drag that starts on a picked card moves all the picked cards that may move: they gather where it is and go together into one part of a column, one after another, in the order of the board (lane after lane, column after column, down each part). The copy under the pointer has `data-count`, and the kit shows the count on it. A drag that starts on a card that is not picked moves that card alone. `selected` (React, with `onSelectedChange`) or `v-model:selected` (Vue) are the values of the picked cards, in the order of the board; `defaultSelected` the ones at first. They stay picked after a move.

`onMove` and `onValueChange` get one move for the whole group, `{ type: 'cards', values, items, from, to }`, with a place in `from` and in `to` for each card. `canMove` is still asked for each card, as a `'card'` move to its own place, so the rules written for one card hold: the group goes only where each of its cards may go. A column with `limit` takes the group only with room for all its cards that come from other columns. When `onMove` gives back a promise, every card of the group waits; if it fails, each card goes back where it was, while all of them are still in the part the move put them in.

```ts
onMove: (move) => (move.type === 'cards' ? api.saveMany(move) : api.saveMove(move))
```

### Adding a card

With `onAdd`, each column has a button under its cards, and with lanes each lane's part of a column has one. It opens a field for the new card's name: Enter adds the card and leaves the field open for the next one; Escape or Cancel closes it. One form is open at a time. The board does not make the card: `onAdd` gets `{ text, column, lane }`, the name without the spaces around it and never empty, and the app adds a card to `cards` with a value of its own. A card that `value` does not place comes last in its column, so nothing else is needed.

React:

```tsx
import { Kanban, type KanbanNewCard } from '@shapeon/react/kanban'
import { useRef, useState } from 'react'

const stages = [
  { value: 'ideas', label: 'Ideas' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]

export function Ideas() {
  const [cards, setCards] = useState([
    { value: 'c1', label: 'Write the intro', column: 'ideas' },
    { value: 'c2', label: 'Pick the photos', column: 'doing' },
  ])
  // The app makes the card, with a value of its own: here the next number, never used before.
  const last = useRef(2)
  const add = ({ text, column }: KanbanNewCard) => {
    last.current += 1
    const value = `c${last.current}`
    setCards((all) => [...all, { value, label: text, column: String(column) }])
  }
  return <Kanban label="Ideas" columns={stages} cards={cards} onAdd={add} />
}
```

Vue:

```vue
<script setup lang="ts">
import { Kanban, type KanbanNewCard } from '@shapeon/vue/kanban'
import { ref } from 'vue'

const stages = [
  { value: 'ideas', label: 'Ideas' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const cards = ref([
  { value: 'c1', label: 'Write the intro', column: 'ideas' },
  { value: 'c2', label: 'Pick the photos', column: 'doing' },
])
// The app makes the card, with a value of its own: here the next number, never used before.
let last = 2
const add = ({ text, column }: KanbanNewCard) => {
  last += 1
  cards.value = [...cards.value, { value: `c${last}`, label: text, column: String(column) }]
}
</script>

<template>
  <Kanban label="Ideas" :columns="stages" :cards="cards" @add="add" />
</template>
```

When `onAdd` gives back a promise, the form waits: the field keeps the name and is read-only, the form has `data-pending`, and another press adds nothing. If the promise fails, the name stays in the field and the board says the card was not added; if the form was closed meanwhile, it says only that. A column at its `limit` takes no new card: its button stays, with `aria-disabled` and a name that says the column is full, and a press says so too. A collapsed column or lane has no form, and collapsing it closes its form; the button is off on a disabled board, column or lane.

```ts
onAdd: async ({ text, column, lane }) => {
  const card = await api.createCard({ text, column, lane })
  setCards((all) => [...all, card])
}
```

The field is an `<input>` that keeps its own text: give it no `value` (React) or `v-model` (Vue). In your own markup it may be a `<textarea>`: Enter then adds the card too, and Shift Enter starts a new line.

### Your own markup

The parts are `KanbanRoot`, `KanbanLabel`, `KanbanContent`, `KanbanColumn`, `KanbanColumnHeader`, `KanbanColumnHandle`, `KanbanColumnTitle`, `KanbanColumnCount`, `KanbanColumnToggle`, `KanbanColumnContent`, `KanbanCard` and `KanbanCardHandle`. A column takes its `column` and a card its `card`; the other parts go inside them. `useKanban` gives their attributes for your own elements; then also render the root's parts for screen readers and the copy: `getInstructionsProps`, `getStatusProps` and `getOverlayProps`.

With lanes, the content holds a `KanbanColumnRow` with each `KanbanColumn` and its header only, then each `KanbanLane` with its `lane`. A lane has a `KanbanLaneHeader` (`KanbanLaneToggle`, `KanbanLaneTitle`, `KanbanLaneCount`) and a `KanbanLaneContent` with a `KanbanCell` for each column, given its `column`, each with a `KanbanCellContent` of cards.

With `onAdd`, a `KanbanAdd` goes after the cards of a column, or with lanes of a cell. It holds the `KanbanAddTrigger` button, or once it is open the `KanbanAddForm` with `KanbanAddInput`, `KanbanAddSubmit` and `KanbanAddCancel`; without children it draws them. `canAdd` and `isAdding` tell your own markup which to draw.

## Accessibility

| Key | Does |
|---|---|
| Space, Enter | On a handle: picks its card or column up, and puts it down. |
| ↓, ↑ | Moves the card held one place on or back in its column; with lanes, past the end, on to the lane below or above. |
| →, ← | Moves the card held to the next column, or the column held one place along; right to left with `dir="rtl"`. |
| Home, End | Moves it to the first or the last place. |
| Escape | Puts it back where it was; with nothing held, lets the picked cards go. In the form for a new card, closes it. |
| Enter | In the field of a new card: adds it. |
| Shift Space | With `multiple`, on a card's handle: picks the card or lets it go. |
| Tab | Puts it back, and moves the focus on. |

Each column is a group named by its title, its cards a list. A handle is a button named after its card or column ("Move card Write the report", "Move column Done") that points at hidden instructions with `aria-describedby`. While something is held, a live region says where it is: picked up, each place it moves to, put down, put back, or sent back by the app, as "Doing, position 2 of 3". What is held by the keys moves itself and keeps the focus on its handle; the copy that follows a pointer is hidden from screen readers. The toggle of a column tells with `aria-expanded` whether its cards show. The button for a new card is named after its column, "Add a card to To do", and says when the column is full; its field is "New card in To do". Opening the form puts the focus in the field, and closing it gives the focus back to the button; the live region says when a card was added or turned down. With lanes, each lane is a group named by its title, the list of each of its parts is named by its column and its lane ("To do Design"), and what is said names the lane too: "Doing, lane Build, position 1 of 2". With `virtual`, each card has `aria-posinset` and `aria-setsize`, so a screen reader says where it is in the whole column. With `multiple`, the instructions also tell how to pick cards; picking one says how many are picked, and a group is said by its count: "2 cards: Doing, positions 2 to 3 of 3". The words are in the texts of the provider, in English, Uzbek and Russian.

## Styling

| Part | Element | States |
|---|---|---|
| `kanban-root` | `<div>` | `data-dragging="pointer"` / `"keyboard"`, `data-disabled` |
| `kanban-label` | `<div>` | |
| `kanban-content` | `<div>` | `data-lanes` with lanes |
| `kanban-column-row` | `<div>` | with lanes: the columns' headers |
| `kanban-column` | `<section>` | `data-value`, `data-dragging`, `data-over`, `data-full`, `data-collapsed`, `data-pending`, `data-disabled` |
| `kanban-column-header` | `<div>` | |
| `kanban-column-handle` | `<button>` | `data-disabled` |
| `kanban-column-title` | `<h3>` | |
| `kanban-column-count` | `<span>` | `data-full` |
| `kanban-column-toggle` | `<button>` | `aria-expanded` |
| `kanban-column-content` | `<ul>` | `hidden` while collapsed, `data-virtual` |
| `kanban-lane` | `<div>` | `data-value`, `data-over`, `data-collapsed`, `data-disabled` |
| `kanban-lane-header` | `<div>` | |
| `kanban-lane-toggle` | `<button>` | `aria-expanded` |
| `kanban-lane-title` | `<h3>` | |
| `kanban-lane-count` | `<span>` | |
| `kanban-lane-content` | `<div>` | `hidden` while collapsed |
| `kanban-cell` | `<div>` | `data-column`, `data-lane`, `data-over`, `data-dragging` (its column's), `data-full`, `data-collapsed`, `data-disabled` |
| `kanban-cell-content` | `<ul>` | `hidden` while its column is collapsed, `data-virtual` |
| `kanban-card` | `<li>` | `data-value`, `data-dragging`, `data-pending`, `data-disabled`; with `multiple`, `data-selected`; with `virtual`, `aria-posinset` and `aria-setsize` |
| `kanban-space` | `<li>` | with `virtual`: the empty space of the cards not drawn, `aria-hidden` |
| `kanban-card-handle` | `<button>` | `data-disabled` |
| `kanban-add` | `<div>` | `data-open`; `hidden` while it has no form |
| `kanban-add-trigger` | `<button>` | `aria-expanded`, `data-disabled`; `aria-disabled` while the column is full |
| `kanban-add-form` | `<form>` | `data-pending` while the app has not answered |
| `kanban-add-input` | `<input>` | `readonly` while the app has not answered |
| `kanban-add-submit` | `<button>` | `aria-disabled` while the app has not answered |
| `kanban-add-cancel` | `<button>` | |
| `kanban-overlay` | `<div>` | the copy that follows the pointer, with `data-drag-copy`; for picked cards moved together, `data-count` |

The kit sets the width of a column with `--shapeon-kanban-column` (18rem) and the most a column's cards take before they scroll with `--shapeon-kanban-height` (32rem). With lanes, a lane grows with its cards and the page scrolls, unless the board is `virtual`: then each lane's part of a column scrolls at the same height. The name of a lane stays in view while the board scrolls along. With `virtual`, a card's text stays on one line. With `multiple`, a picked card has the accent border and background, and the copy of a group shows how many cards it holds. Cards and columns slide to their new places in 150 ms, and not at all for users who ask for less motion.

## API

### Kanban

A whole board in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: KanbanColumnValue[], details: KanbanChange<Column, Card, Lane>) => void` | Called with the new board; `details.move` tells what moved, `null` when a move is put back. |
| `onCollapsedChange` | `(collapsed: Column["value"][]) => void` | Called with the values of the collapsed columns. |
| `onCollapsedLanesChange` | `(collapsed: Lane["value"][]) => void` | Called with the values of the collapsed lanes. |
| `onSelectedChange` | `(selected: Card["value"][]) => void` | With `multiple`: called with the values of the picked cards, in the order of the board. |
| `columns` (required) | `readonly Column[]` | The columns, in any order: `value` puts them in order. |
| `cards` (required) | `readonly Card[]` | The cards: each in the column `value` puts it in, or else in its own `column`. |
| `lanes` | `readonly Lane[]` | Rows across the board, in order, such as a team or a person. Each card is in one lane, and each column has a part in every lane. A card whose lane is not here is left out. |
| `value` | `KanbanColumnValue[]` | The board: the columns in order, each with its cards in order, as values; with lanes, one entry for each lane's part of each column. |
| `defaultValue` | `KanbanColumnValue[]` | The board at first, when `value` is not set. Default: the columns and cards in their own order. |
| `disabled` | `boolean` | No card and no column can be moved. |
| `canMove` | `(move: KanbanCardMove<Card> \| KanbanColumnMove<Column>) => boolean` | Whether a card or a column may go to a place; a place it may not go to is passed over. Picked cards moved together go only where each of them may go: it is asked for each card. |
| `onMove` | `(move: KanbanMove<Column, Card>) => unknown` | Called once a move is shown. A promise it gives back that fails puts the card or the column back where it was, and says so; until it settles, the card or the column cannot be moved. |
| `onAdd` | `(card: KanbanNewCard<Column, Lane>) => unknown` | Gives each column, or each lane's part of it, a form for a new card under its cards, and is called with the name typed there and the place. The app adds the card to `cards`, with that `column` and `lane`: a card that `value` does not place comes last in its column. A promise it gives back keeps the form waiting; one that fails keeps the name in the field, and says so. A column at its `limit` takes no new card. |
| `collapsed` | `Column["value"][]` | The columns whose cards are hidden, by value. |
| `defaultCollapsed` | `Column["value"][]` | The columns whose cards are hidden at first, when `collapsed` is not set. |
| `collapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden, by value. |
| `defaultCollapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden at first, when `collapsedLanes` is not set. |
| `virtual` | `VirtualListOption` | For columns of many cards: each column, or each lane's part of it, draws only the cards in view and a few around them. All cards are then one height, measured from the first ones drawn (`itemHeight` until then). |
| `multiple` | `boolean` | Several cards can be picked and moved together: Ctrl or Command and a click picks a card or lets it go, Shift and a click picks the cards between, Shift and Space does it by the keys, Escape lets them all go. A drag that starts on a picked card moves all the picked cards. |
| `selected` | `Card["value"][]` | With `multiple`: the picked cards, by value. |
| `defaultSelected` | `Card["value"][]` | With `multiple`: the picked cards at first, when `selected` is not set. |
| `api` | `UseKanbanReturn<Column, Card, Lane>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | The name of the board, shown above it. |
| `renderCard` | `(card: Card) => ReactNode` | Content of a card, after its handle. Default: its text. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly KanbanColumnValue[]` | The board, for `v-model`. |
| `onUpdate:modelValue` | `(value: KanbanColumnValue[], details: KanbanChange<Column, Card, Lane>) => void` | The second argument tells what moved, or `move: null` when a move is put back. |
| `onUpdate:collapsed` | `(collapsed: Column["value"][]) => void` | The collapsed columns, for `v-model:collapsed`. |
| `onUpdate:collapsedLanes` | `(collapsed: Lane["value"][]) => void` | The collapsed lanes, for `v-model:collapsedLanes`. |
| `onUpdate:selected` | `(selected: Card["value"][]) => void` | With `multiple`: the picked cards, for `v-model:selected`. |
| `defaultValue` | `KanbanColumnValue[]` | The board at first, when `value` is not set. Default: the columns and cards in their own order. |
| `multiple` | `boolean` | Several cards can be picked and moved together: Ctrl or Command and a click picks a card or lets it go, Shift and a click picks the cards between, Shift and Space does it by the keys, Escape lets them all go. A drag that starts on a picked card moves all the picked cards. |
| `disabled` | `boolean` | No card and no column can be moved. |
| `virtual` | `VirtualListOption` | For columns of many cards: each column, or each lane's part of it, draws only the cards in view and a few around them. All cards are then one height, measured from the first ones drawn (`itemHeight` until then). |
| `columns` (required) | `readonly Column[]` | The columns, in any order: `value` puts them in order. |
| `selected` | `Card["value"][]` | With `multiple`: the picked cards, by value. |
| `defaultSelected` | `Card["value"][]` | With `multiple`: the picked cards at first, when `selected` is not set. |
| `cards` (required) | `readonly Card[]` | The cards: each in the column `value` puts it in, or else in its own `column`. |
| `lanes` | `readonly Lane[]` | Rows across the board, in order, such as a team or a person. Each card is in one lane, and each column has a part in every lane. A card whose lane is not here is left out. |
| `canMove` | `(move: KanbanCardMove<Card> \| KanbanColumnMove<Column>) => boolean` | Whether a card or a column may go to a place; a place it may not go to is passed over. Picked cards moved together go only where each of them may go: it is asked for each card. |
| `onMove` | `(move: KanbanMove<Column, Card>) => unknown` | Called once a move is shown. A promise it gives back that fails puts the card or the column back where it was, and says so; until it settles, the card or the column cannot be moved. |
| `onAdd` | `(card: KanbanNewCard<Column, Lane>) => unknown` | Gives each column, or each lane's part of it, a form for a new card under its cards, and is called with the name typed there and the place. The app adds the card to `cards`, with that `column` and `lane`: a card that `value` does not place comes last in its column. A promise it gives back keeps the form waiting; one that fails keeps the name in the field, and says so. A column at its `limit` takes no new card. |
| `collapsed` | `Column["value"][]` | The columns whose cards are hidden, by value. |
| `defaultCollapsed` | `Column["value"][]` | The columns whose cards are hidden at first, when `collapsed` is not set. |
| `collapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden, by value. |
| `defaultCollapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden at first, when `collapsedLanes` is not set. |
| `api` | `UseKanbanReturn<Column, Card, Lane> \| KanbanApi<Column, Card, Lane, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |
| `label` | `string` | The name of the board, shown above it. Or the `label` slot. |

### KanbanRoot

React:

Holds the state. Renders a `<div>` with what a screen reader is told and the place where the dragged copy goes; without children, the board itself.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: KanbanColumnValue[], details: KanbanChange<Column, Card, Lane>) => void` | Called with the new board; `details.move` tells what moved, `null` when a move is put back. |
| `onCollapsedChange` | `(collapsed: Column["value"][]) => void` | Called with the values of the collapsed columns. |
| `onCollapsedLanesChange` | `(collapsed: Lane["value"][]) => void` | Called with the values of the collapsed lanes. |
| `onSelectedChange` | `(selected: Card["value"][]) => void` | With `multiple`: called with the values of the picked cards, in the order of the board. |
| `columns` (required) | `readonly Column[]` | The columns, in any order: `value` puts them in order. |
| `cards` (required) | `readonly Card[]` | The cards: each in the column `value` puts it in, or else in its own `column`. |
| `lanes` | `readonly Lane[]` | Rows across the board, in order, such as a team or a person. Each card is in one lane, and each column has a part in every lane. A card whose lane is not here is left out. |
| `value` | `KanbanColumnValue[]` | The board: the columns in order, each with its cards in order, as values; with lanes, one entry for each lane's part of each column. |
| `defaultValue` | `KanbanColumnValue[]` | The board at first, when `value` is not set. Default: the columns and cards in their own order. |
| `disabled` | `boolean` | No card and no column can be moved. |
| `canMove` | `(move: KanbanCardMove<Card> \| KanbanColumnMove<Column>) => boolean` | Whether a card or a column may go to a place; a place it may not go to is passed over. Picked cards moved together go only where each of them may go: it is asked for each card. |
| `onMove` | `(move: KanbanMove<Column, Card>) => unknown` | Called once a move is shown. A promise it gives back that fails puts the card or the column back where it was, and says so; until it settles, the card or the column cannot be moved. |
| `onAdd` | `(card: KanbanNewCard<Column, Lane>) => unknown` | Gives each column, or each lane's part of it, a form for a new card under its cards, and is called with the name typed there and the place. The app adds the card to `cards`, with that `column` and `lane`: a card that `value` does not place comes last in its column. A promise it gives back keeps the form waiting; one that fails keeps the name in the field, and says so. A column at its `limit` takes no new card. |
| `collapsed` | `Column["value"][]` | The columns whose cards are hidden, by value. |
| `defaultCollapsed` | `Column["value"][]` | The columns whose cards are hidden at first, when `collapsed` is not set. |
| `collapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden, by value. |
| `defaultCollapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden at first, when `collapsedLanes` is not set. |
| `virtual` | `VirtualListOption` | For columns of many cards: each column, or each lane's part of it, draws only the cards in view and a few around them. All cards are then one height, measured from the first ones drawn (`itemHeight` until then). |
| `multiple` | `boolean` | Several cards can be picked and moved together: Ctrl or Command and a click picks a card or lets it go, Shift and a click picks the cards between, Shift and Space does it by the keys, Escape lets them all go. A drag that starts on a picked card moves all the picked cards. |
| `selected` | `Card["value"][]` | With `multiple`: the picked cards, by value. |
| `defaultSelected` | `Card["value"][]` | With `multiple`: the picked cards at first, when `selected` is not set. |
| `api` | `UseKanbanReturn<Column, Card, Lane>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>` with what a screen reader is told and the place where the dragged copy goes; without a slot, the board itself.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly KanbanColumnValue[]` | The board, for `v-model`. |
| `onUpdate:modelValue` | `(value: KanbanColumnValue[], details: KanbanChange<Column, Card, Lane>) => void` | The second argument tells what moved, or `move: null` when a move is put back. |
| `onUpdate:collapsed` | `(collapsed: Column["value"][]) => void` | The collapsed columns, for `v-model:collapsed`. |
| `onUpdate:collapsedLanes` | `(collapsed: Lane["value"][]) => void` | The collapsed lanes, for `v-model:collapsedLanes`. |
| `onUpdate:selected` | `(selected: Card["value"][]) => void` | With `multiple`: the picked cards, for `v-model:selected`. |
| `defaultValue` | `KanbanColumnValue[]` | The board at first, when `value` is not set. Default: the columns and cards in their own order. |
| `multiple` | `boolean` | Several cards can be picked and moved together: Ctrl or Command and a click picks a card or lets it go, Shift and a click picks the cards between, Shift and Space does it by the keys, Escape lets them all go. A drag that starts on a picked card moves all the picked cards. |
| `disabled` | `boolean` | No card and no column can be moved. |
| `virtual` | `VirtualListOption` | For columns of many cards: each column, or each lane's part of it, draws only the cards in view and a few around them. All cards are then one height, measured from the first ones drawn (`itemHeight` until then). |
| `columns` (required) | `readonly Column[]` | The columns, in any order: `value` puts them in order. |
| `selected` | `Card["value"][]` | With `multiple`: the picked cards, by value. |
| `defaultSelected` | `Card["value"][]` | With `multiple`: the picked cards at first, when `selected` is not set. |
| `cards` (required) | `readonly Card[]` | The cards: each in the column `value` puts it in, or else in its own `column`. |
| `lanes` | `readonly Lane[]` | Rows across the board, in order, such as a team or a person. Each card is in one lane, and each column has a part in every lane. A card whose lane is not here is left out. |
| `canMove` | `(move: KanbanCardMove<Card> \| KanbanColumnMove<Column>) => boolean` | Whether a card or a column may go to a place; a place it may not go to is passed over. Picked cards moved together go only where each of them may go: it is asked for each card. |
| `onMove` | `(move: KanbanMove<Column, Card>) => unknown` | Called once a move is shown. A promise it gives back that fails puts the card or the column back where it was, and says so; until it settles, the card or the column cannot be moved. |
| `onAdd` | `(card: KanbanNewCard<Column, Lane>) => unknown` | Gives each column, or each lane's part of it, a form for a new card under its cards, and is called with the name typed there and the place. The app adds the card to `cards`, with that `column` and `lane`: a card that `value` does not place comes last in its column. A promise it gives back keeps the form waiting; one that fails keeps the name in the field, and says so. A column at its `limit` takes no new card. |
| `collapsed` | `Column["value"][]` | The columns whose cards are hidden, by value. |
| `defaultCollapsed` | `Column["value"][]` | The columns whose cards are hidden at first, when `collapsed` is not set. |
| `collapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden, by value. |
| `defaultCollapsedLanes` | `Lane["value"][]` | The lanes whose cards are hidden at first, when `collapsedLanes` is not set. |
| `api` | `UseKanbanReturn<Column, Card, Lane> \| KanbanApi<Column, Card, Lane, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### KanbanLabel

React:

The name of the board.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanContent

React:

The columns: a `<div>`. Without children, each column with its header and its cards; with lanes, the columns' headers, then each lane.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnRow

React:

With lanes: the row of the columns' headers, above the lanes.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumn

React:

One column: a `<section>`. Give it its `column`.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `KanbanColumnData<ItemValue>` | The column it stands for, one of `columns`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnHeader

React:

The top of a column: the column is dragged from it, but from its own controls.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnTitle

React:

The name of a column: an `<h3>`, which names the column.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnCount

React:

How many cards a column has, and its limit. Without children, "3" or "3 / 5".

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnHandle

React:

The button that moves its column: dragged at once, or with the keys.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnToggle

React:

The button that hides or shows the cards of its column.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanColumnContent

React:

The cards of a column: a `<ul>`, hidden while the column is collapsed. Without children it draws them, each with its handle: with `virtual`, only those in view.

| Prop | Type | Description |
|---|---|---|
| `renderCard` | `(card: KanbanCardData) => ReactNode` | Content of a card, after its handle, when the part draws its cards. Default: its text. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLane

React:

One lane: a `<div>` with its header and its part of every column. Give it its `lane`.

| Prop | Type | Description |
|---|---|---|
| `lane` (required) | `KanbanLaneData<ItemValue>` | The lane it stands for, one of `lanes`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLaneHeader

React:

The top of a lane: its name, its count and its toggle.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLaneTitle

React:

The name of a lane: an `<h3>`, which names the lane and its parts of the columns.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLaneCount

React:

How many cards a lane has. Without children, "3".

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLaneToggle

React:

The button that hides or shows the cards of its lane.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanLaneContent

React:

A lane's parts of the columns: a `<div>`, hidden while the lane is collapsed.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanCell

React:

A lane's part of a column: a `<div>`. Give it its `column`; put it in a lane.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `KanbanColumnData<ItemValue>` | The column it stands for, one of `columns`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanCellContent

React:

The cards of a lane's part of a column: a `<ul>`, hidden while the column is collapsed. Without children it draws them, each with its handle: with `virtual`, only those in view.

| Prop | Type | Description |
|---|---|---|
| `renderCard` | `(card: KanbanCardData) => ReactNode` | Content of a card, after its handle, when the part draws its cards. Default: its text. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanCard

React:

One card: an `<li>`, dragged from anywhere on it but its own controls. Give it its `card`.

| Prop | Type | Description |
|---|---|---|
| `card` (required) | `KanbanCardData<ItemValue>` | The card it stands for, one of `cards`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanCardHandle

React:

The button that moves its card: dragged at once, or with the keys. Put it in a card.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAdd

React:

With `onAdd`, under the cards of a column, or with lanes of a cell: a `<div>`, drawn while its cards are shown. Without children, the button, or the form once it is open.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAddTrigger

React:

The button that opens the form for a new card; off while the column is full.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAddForm

React:

The form for a new card: a `<form>`. Without children, its field and its two buttons.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAddInput

React:

The field of the new card's name: an `<input>` that keeps its own text. Give it no `value`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAddSubmit

React:

The button that adds the card.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### KanbanAddCancel

React:

The button that closes the form.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useKanban

React:

The board without components. Spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `columns` (required) | `KanbanColumnView<Column, Card, KanbanLaneData<ItemValue>>[]` | The columns with their cards as they are shown: in a drag, with the dragged one where it would go. With lanes, each column has all its cards, lane after lane. |
| `lanes` (required) | `KanbanLaneView<Column, Card, Lane>[]` | With `lanes`: each lane with its part of every column, as they are shown. Without, or with no lane, empty: the board is then drawn as columns. |
| `value` (required) | `KanbanColumnValue[]` | The board now, as values. |
| `dragging` (required) | `KanbanDragging<Column, Card> \| null` | The card or the column being dragged, or `null`. |
| `collapsed` (required) | `Column["value"][]` | The values of the collapsed columns. |
| `collapsedLanes` (required) | `Lane["value"][]` | The values of the collapsed lanes. |
| `selected` (required) | `Card["value"][]` | With `multiple`: the values of the picked cards on the board, in its order. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when every card is drawn. |
| `instructions` (required) | `string` | The words of the instructions part: how to move a card or a column with the keys. |
| `announcement` (required) | `string` | The words of the status part: what the board last said. |
| `isCollapsed` (required) | `(column: Column) => boolean` | Whether a column's cards are hidden. |
| `isLaneCollapsed` (required) | `(lane: Lane) => boolean` | Whether a lane's cards are hidden. |
| `isSelected` (required) | `(card: Card) => boolean` | With `multiple`: whether a card is picked. |
| `isFull` (required) | `(column: Column) => boolean` | Whether a column has as many cards as its `limit`, in all its lanes. |
| `countOf` (required) | `(column: Column) => string` | The count of a column's cards, with its limit when it has one: "3" or "3 / 5". |
| `laneCountOf` (required) | `(lane: Lane) => string` | The count of a lane's cards: "3". |
| `setValue` (required) | `(value: KanbanColumnValue[]) => void` | Puts the board in an order, from outside. |
| `setCollapsed` (required) | `(column: Column, collapsed: boolean) => void` | Hides or shows a column's cards. |
| `setLaneCollapsed` (required) | `(lane: Lane, collapsed: boolean) => void` | Hides or shows a lane's cards. |
| `setSelected` (required) | `(values: Card["value"][]) => void` | With `multiple`: picks the cards of these values, and lets the others go. |
| `settle` (required) | `() => void` | For the adapter, after the board is drawn: slides things into place and keeps the focus. |
| `cardList` (required) | `(props: KanbanCardListProps<Column, Lane>) => KanbanCardList<Card>` | The cards of a column, or of a lane's part of it, to draw: all of them, or with `virtual` some. |
| `canAdd` (required) | `(props: KanbanAddProps<Column, Lane>) => boolean` | With `onAdd`: whether a column, or with lanes a lane's part of it, has a form for a new card now. It has none while its cards are hidden. |
| `isAdding` (required) | `(props: KanbanAddProps<Column, Lane>) => boolean` | Whether its form for a new card is open. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getColumnRowProps` (required) | `() => HTMLAttributes<HTMLElement>` | With lanes: the row of the columns, above the lanes. |
| `getColumnProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Attributes for your column element. |
| `getColumnHeaderProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Attributes for your column-header element. |
| `getColumnTitleProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Attributes for your column-title element. |
| `getColumnCountProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | How many cards a column has, and its limit: "3" or "3 / 5". |
| `getColumnHandleProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Attributes for your column-handle element. |
| `getColumnToggleProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Attributes for your column-toggle element. |
| `getColumnContentProps` (required) | `(props: ColumnPartProps<Column>) => HTMLAttributes<HTMLElement>` | Without lanes: the cards of a column. |
| `getLaneProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your lane element. |
| `getLaneHeaderProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your lane-header element. |
| `getLaneTitleProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your lane-title element. |
| `getLaneCountProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your lane-count element. |
| `getLaneToggleProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your lane-toggle element. |
| `getLaneContentProps` (required) | `(props: LanePartProps<Lane>) => HTMLAttributes<HTMLElement>` | A lane's parts of the columns. |
| `getCellProps` (required) | `(props: KanbanCellProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | A lane's part of a column. |
| `getCellContentProps` (required) | `(props: KanbanCellProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | The cards of a lane's part of a column. |
| `getCardProps` (required) | `(props: CardPartProps<Card>) => HTMLAttributes<HTMLElement>` | Attributes for your card element. |
| `getCardHandleProps` (required) | `(props: CardPartProps<Card>) => HTMLAttributes<HTMLElement>` | Attributes for your card-handle element. |
| `getAddProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | Under the cards of a column, or with lanes of a lane's part of it: the place for a new card. |
| `getAddTriggerProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | The button that opens the form; off, and saying why, while the column is full. |
| `getAddFormProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | The form: its field and its buttons. Escape closes it. |
| `getAddInputProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | The field of the new card's name: an `<input>`, or a `<textarea>` where Enter adds it too. |
| `getAddSubmitProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your add-submit element. |
| `getAddCancelProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes<HTMLElement>` | Attributes for your add-cancel element. |
| `getInstructionsProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your instructions element. |
| `getStatusProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your status element. |
| `getOverlayProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your overlay element. |

Vue:

The board without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `columns` (required) | `KanbanColumnView<Column, Card, KanbanLaneData<ItemValue>>[]` | The columns with their cards as they are shown: in a drag, with the dragged one where it would go. With lanes, each column has all its cards, lane after lane. |
| `lanes` (required) | `KanbanLaneView<Column, Card, Lane>[]` | With `lanes`: each lane with its part of every column, as they are shown. Without, or with no lane, empty: the board is then drawn as columns. |
| `value` (required) | `KanbanColumnValue[]` | The board now, as values. |
| `dragging` (required) | `KanbanDragging<Column, Card> \| null` | The card or the column being dragged, or `null`. |
| `collapsed` (required) | `Column["value"][]` | The values of the collapsed columns. |
| `collapsedLanes` (required) | `Lane["value"][]` | The values of the collapsed lanes. |
| `selected` (required) | `Card["value"][]` | With `multiple`: the values of the picked cards on the board, in its order. |
| `virtual` (required) | `VirtualListOptions` | The settings of `virtual`, or `undefined` when every card is drawn. |
| `instructions` (required) | `string` | The words of the instructions part: how to move a card or a column with the keys. |
| `announcement` (required) | `string` | The words of the status part: what the board last said. |
| `isCollapsed` (required) | `(column: Column) => boolean` | Whether a column's cards are hidden. |
| `isLaneCollapsed` (required) | `(lane: Lane) => boolean` | Whether a lane's cards are hidden. |
| `isSelected` (required) | `(card: Card) => boolean` | With `multiple`: whether a card is picked. |
| `isFull` (required) | `(column: Column) => boolean` | Whether a column has as many cards as its `limit`, in all its lanes. |
| `countOf` (required) | `(column: Column) => string` | The count of a column's cards, with its limit when it has one: "3" or "3 / 5". |
| `laneCountOf` (required) | `(lane: Lane) => string` | The count of a lane's cards: "3". |
| `setValue` (required) | `(value: KanbanColumnValue[]) => void` | Puts the board in an order, from outside. |
| `setCollapsed` (required) | `(column: Column, collapsed: boolean) => void` | Hides or shows a column's cards. |
| `setLaneCollapsed` (required) | `(lane: Lane, collapsed: boolean) => void` | Hides or shows a lane's cards. |
| `setSelected` (required) | `(values: Card["value"][]) => void` | With `multiple`: picks the cards of these values, and lets the others go. |
| `settle` (required) | `() => void` | For the adapter, after the board is drawn: slides things into place and keeps the focus. |
| `cardList` (required) | `(props: KanbanCardListProps<Column, Lane>) => KanbanCardList<Card>` | The cards of a column, or of a lane's part of it, to draw: all of them, or with `virtual` some. |
| `canAdd` (required) | `(props: KanbanAddProps<Column, Lane>) => boolean` | With `onAdd`: whether a column, or with lanes a lane's part of it, has a form for a new card now. It has none while its cards are hidden. |
| `isAdding` (required) | `(props: KanbanAddProps<Column, Lane>) => boolean` | Whether its form for a new card is open. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getColumnRowProps` (required) | `() => HTMLAttributes` | With lanes: the row of the columns, above the lanes. |
| `getColumnProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Attributes for your column element. |
| `getColumnHeaderProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Attributes for your column-header element. |
| `getColumnTitleProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Attributes for your column-title element. |
| `getColumnCountProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | How many cards a column has, and its limit: "3" or "3 / 5". |
| `getColumnHandleProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Attributes for your column-handle element. |
| `getColumnToggleProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Attributes for your column-toggle element. |
| `getColumnContentProps` (required) | `(props: KanbanColumnProps<Column>) => HTMLAttributes` | Without lanes: the cards of a column. |
| `getLaneProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | Attributes for your lane element. |
| `getLaneHeaderProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | Attributes for your lane-header element. |
| `getLaneTitleProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | Attributes for your lane-title element. |
| `getLaneCountProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | Attributes for your lane-count element. |
| `getLaneToggleProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | Attributes for your lane-toggle element. |
| `getLaneContentProps` (required) | `(props: KanbanLaneProps<Lane>) => HTMLAttributes` | A lane's parts of the columns. |
| `getCellProps` (required) | `(props: KanbanCellProps<Column, Lane>) => HTMLAttributes` | A lane's part of a column. |
| `getCellContentProps` (required) | `(props: KanbanCellProps<Column, Lane>) => HTMLAttributes` | The cards of a lane's part of a column. |
| `getCardProps` (required) | `(props: KanbanCardProps<Card>) => HTMLAttributes` | Attributes for your card element. |
| `getCardHandleProps` (required) | `(props: KanbanCardProps<Card>) => HTMLAttributes` | Attributes for your card-handle element. |
| `getAddProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | Under the cards of a column, or with lanes of a lane's part of it: the place for a new card. |
| `getAddTriggerProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | The button that opens the form; off, and saying why, while the column is full. |
| `getAddFormProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | The form: its field and its buttons. Escape closes it. |
| `getAddInputProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | The field of the new card's name: an `<input>`, or a `<textarea>` where Enter adds it too. |
| `getAddSubmitProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | Attributes for your add-submit element. |
| `getAddCancelProps` (required) | `(props: KanbanAddProps<Column, Lane>) => HTMLAttributes` | Attributes for your add-cancel element. |
| `getInstructionsProps` (required) | `() => HTMLAttributes` | Attributes for your instructions element. |
| `getStatusProps` (required) | `() => HTMLAttributes` | Attributes for your status element. |
| `getOverlayProps` (required) | `() => HTMLAttributes` | Attributes for your overlay element. |
