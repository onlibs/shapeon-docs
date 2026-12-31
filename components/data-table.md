# DataTable

A table of rows: ordered by a column, found by a search, filtered, on pages.

React:

```tsx
import { DataTable, type DataTableColumn } from '@shapeon/react/data-table'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  {
    key: 'total',
    label: 'Total',
    sortable: true,
    align: 'end',
    cell: (order) => `${order.total} USD`,
  },
]

export function Orders() {
  return (
    <DataTable
      rows={orders}
      columns={columns}
      label="Orders"
      searchable
      defaultQuery={{ pageSize: 5 }}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DataTable, type DataTableColumn } from '@shapeon/vue/data-table'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end' },
]
// A value here, not only in the template: the linter would make the import a type.
const rows = orders
</script>

<template>
  <DataTable :rows="rows" :columns="columns" label="Orders" searchable :default-query="{ pageSize: 5 }">
    <template #cell-total="{ value }">{{ value }} USD</template>
  </DataTable>
</template>
```

## When to use

Use `DataTable` for rows of the same kind that people compare, order and look through: orders, customers, payments. For a short list of choices, use a [Select](https://shapeon.onlibs.dev/components/select); for a few facts about one thing, a [Card](https://shapeon.onlibs.dev/components/card).

## Examples

### Try the options

Choose a search field, a selection, the rows on a page and how close they stand, and copy the code: only what differs from the defaults is written.

### Columns

`columns` says what the table shows. Each column has a `key`, the field of a row (or `value`, a function that reads it), and a `label` for its header. `sortable` lets a click on the header order the rows: up, down, then as they came. `align: 'end'` sets numbers to the right. A cell shows its value as text: `cell` in React, a `cell-<key>` slot in Vue, draws it your way.

Keep `columns` the same array between renders, outside the component or in `useMemo`: a new array works the rows out again.

### Search

`searchable` shows a search field. Each word is found in any column, in any order, with no care for case or for the way an Uzbek apostrophe is written (`oʻ`, `o‘`, `o'`). `searchable: false` on a column leaves it out of the search.

### Filters

The fields of the filters are yours: a [Select](https://shapeon.onlibs.dev/components/select), a [DatePicker](https://shapeon.onlibs.dev/components/date-picker), anything. DataTable keeps their values in its query, and a row stays when its value is the same, one of a list, or within `{ from, to }`. A column's own `filter` decides for itself.

React:

```tsx
import { DataTable, type DataTableColumn, useDataTable } from '@shapeon/react/data-table'
import { Select } from '@shapeon/react/select'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer' },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]
const cities = [...new Set(orders.map((order) => order.city))].map((city) => ({
  value: city,
  label: city,
}))

export function OrdersByCity() {
  const table = useDataTable({ rows: orders, columns, label: 'Orders by city' })
  return (
    <div className="stack">
      <Select
        label="City"
        placeholder="Every city"
        items={cities}
        value={(table.query.filters.city as string | undefined) ?? null}
        onValueChange={(city) => table.setFilter('city', city)}
      />
      <DataTable api={table} />
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DataTable, type DataTableColumn, useDataTable } from '@shapeon/vue/data-table'
import { Select } from '@shapeon/vue/select'
import { computed } from 'vue'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer' },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]
const cities = [...new Set(orders.map((order) => order.city))].map((city) => ({
  value: city,
  label: city,
}))
const table = useDataTable({ rows: orders, columns, label: 'Orders by city' })
const city = computed({
  get: () => (table.value.query.filters.city as string | undefined) ?? null,
  set: (value) => table.value.setFilter('city', value),
})
</script>

<template>
  <div class="stack">
    <Select v-model="city" label="City" placeholder="Every city" :items="cities" />
    <DataTable :api="table" />
  </div>
</template>
```

### Selection

`selectable` puts a box before each row, and one in the header that selects the rows of the page, or none of them. The selection is the keys of the rows (`rowKey`, by default `id`), kept across pages, searches and filters: `defaultSelected` to start from, or `selected` with `onSelectedChange` (`v-model:selected` in Vue). With `name`, a form sends the keys, one field each. `useDataTable` also gives `selectedRows`, `setSelected` and `clearSelection`, for a bar of actions of your own.

React:

```tsx
import { DataTable, type DataTableColumn } from '@shapeon/react/data-table'
import { useState } from 'react'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]

export function OrdersToShip() {
  const [picked, setPicked] = useState<string[]>([])
  return (
    <form className="stack">
      <DataTable
        rows={orders}
        columns={columns}
        label="Orders to ship"
        selectable
        name="orders"
        selected={picked}
        onSelectedChange={setPicked}
        defaultQuery={{ pageSize: 5 }}
      />
      <p>{picked.length} selected</p>
    </form>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DataTable, type DataTableColumn } from '@shapeon/vue/data-table'
import { ref } from 'vue'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]
const picked = ref<string[]>([])
// A value here, not only in the template: the linter would make the import a type.
const rows = orders
</script>

<template>
  <form class="stack">
    <DataTable
      v-model:selected="picked"
      :rows="rows"
      :columns="columns"
      label="Orders to ship"
      selectable
      name="orders"
      :default-query="{ pageSize: 5 }"
    />
    <p>{{ picked.length }} selected</p>
  </form>
</template>
```

### Actions on the selected rows

`useDataTable` gives the selected rows and `clearSelection`: a bar of your own works on them, and the table takes the same state with `api`.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { DataTable, type DataTableColumn, useDataTable } from '@shapeon/react/data-table'
import { useState } from 'react'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]

export function OrdersWithActions() {
  const [shipped, setShipped] = useState<string[]>([])
  const table = useDataTable({
    rows: orders,
    columns,
    label: 'Orders with actions',
    selectable: true,
    defaultQuery: { pageSize: 5 },
  })
  const picked = table.selectedRows
  const ship = () => {
    setShipped(picked.map((order) => order.customer))
    table.clearSelection()
  }
  return (
    <div className="stack">
      <div className="row" role="toolbar" aria-label="Selected orders">
        <span>{picked.length} selected</span>
        <Button data-variant="primary" disabled={picked.length === 0} onClick={ship}>
          Ship
        </Button>
        <Button disabled={picked.length === 0} onClick={table.clearSelection}>
          Clear
        </Button>
      </div>
      <DataTable api={table} />
      {shipped.length > 0 && <p>Shipped: {shipped.join(', ')}</p>}
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { DataTable, type DataTableColumn, useDataTable } from '@shapeon/vue/data-table'
import { computed, ref } from 'vue'
import { type Order, orders } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Total', align: 'end' },
]
const shipped = ref<string[]>([])
const table = useDataTable({
  rows: orders,
  columns,
  label: 'Orders with actions',
  selectable: true,
  defaultQuery: { pageSize: 5 },
})
const picked = computed(() => table.value.selectedRows)
const ship = () => {
  shipped.value = picked.value.map((order) => order.customer)
  table.value.clearSelection()
}
</script>

<template>
  <div class="stack">
    <div class="row" role="toolbar" aria-label="Selected orders">
      <span>{{ picked.length }} selected</span>
      <Button data-variant="primary" :disabled="picked.length === 0" @click="ship">Ship</Button>
      <Button :disabled="picked.length === 0" @click="table.clearSelection()">Clear</Button>
    </div>
    <DataTable :api="table" />
    <p v-if="shipped.length > 0">Shipped: {{ shipped.join(', ') }}</p>
  </div>
</template>
```

### The query

All that the table shows is one query: `{ sort, search, filters, page, pageSize }`. Give `defaultQuery` to start from it, or `query` with `onQueryChange` (`v-model:query` in Vue) to keep it in your state. A change of the order, the search or a filter goes back to the first page.

### The query in the address

`queryToSearchParams` and `queryFromSearchParams` from `@shapeon/core` write the query in the address of the page and read it back, so that a link opens the same rows: `?sort=-total&q=tashkent&page=2`. What equals the defaults is left out. Your router keeps the address.

```ts
import { queryFromSearchParams, queryToSearchParams } from '@shapeon/core'

const query = queryFromSearchParams(location.search, { pageSize: 20 })
history.replaceState(null, '', `?${queryToSearchParams(query, { pageSize: 20 })}`)
```

With a router, the query is read from the address and each change goes back to it, so the Back button and a shared link show the same rows. Keep the defaults outside the component, the same object every time:

```tsx [React Router]
import { queryFromSearchParams, queryToSearchParams } from '@shapeon/core'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

const defaults = { pageSize: 20 }

function Orders() {
  const [params, setParams] = useSearchParams()
  const query = useMemo(() => queryFromSearchParams(params, defaults), [params])
  return (
    <DataTable
      rows={orders}
      columns={columns}
      label="Orders"
      query={query}
      onQueryChange={(next) => setParams(queryToSearchParams(next, defaults), { replace: true })}
    />
  )
}
```

```vue [Vue Router]
<script setup lang="ts">
import { type DataTableQuery, queryFromSearchParams, queryToSearchParams } from '@shapeon/core'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const defaults = { pageSize: 20 }
const route = useRoute()
const router = useRouter()
const query = computed(() =>
  queryFromSearchParams(new URL(route.fullPath, 'http://page').searchParams, defaults),
)
const change = (next: DataTableQuery) => {
  const search = queryToSearchParams(next, defaults).toString()
  router.replace(search ? `${route.path}?${search}` : route.path)
}
</script>

<template>
  <DataTable :rows="orders" :columns="columns" label="Orders" :query="query" @update:query="change" />
</template>
```

Both keep only the parameters of the table in the address; when the page has others, add them to what `queryToSearchParams` gives.

### Virtual scrolling

For many thousands of rows in the browser, `virtual` puts them all in one box that scrolls, in place of pages, and draws only those in view and a few around them: ten thousand rows or a hundred thousand scroll as lightly as fifty. Ordering, the search, filters and selection work as before; the box in the header then selects every row that matches. The header stays on top while the rows scroll.

React:

```tsx
import { DataTable, type DataTableColumn } from '@shapeon/react/data-table'
import { manyOrders, type Order } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end' },
]

export function ManyOrders() {
  return (
    <DataTable
      rows={manyOrders()}
      columns={columns}
      label="Ten thousand orders"
      searchable
      virtual
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DataTable, type DataTableColumn } from '@shapeon/vue/data-table'
import { manyOrders, type Order } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end' },
]
const rows = manyOrders()
</script>

<template>
  <DataTable :rows="rows" :columns="columns" label="Ten thousand orders" searchable virtual />
</template>
```

The box is `30rem` high: set `--shapeon-data-table-height` in your CSS for another height, or `100%` in a container that has one. Rows have one height, measured from the first one drawn, so a cell keeps to one line; `virtual: { rowHeight, overscan }` gives the guess before that and how many rows are drawn around those in view. The row with the focus stays drawn when it scrolls away, so the keyboard never loses its place. With a server, the table has pages.

### On a narrow screen

Every table is in a box, `DataTableViewport`, that scrolls across when the table is wider than the box: on a phone the columns keep their width and the page does not move sideways. The box measures itself, and while the table is wider it is a region named after the table that takes the focus, so the keyboard scrolls it too. With `DataTableRoot`, `DataTableTable` puts itself in one, unless it is already in yours.

### Rows close together

With the [kit](https://shapeon.onlibs.dev/guide/kit), `data-size="sm"` on the table makes its rows lower and its text smaller, for many rows at a glance.

```html
<DataTable data-size="sm" :rows="orders" :columns="columns" label="Orders" />
```

### While the rows load

While a table from a server has no rows yet, it says "Loading…" in their place. `empty` (React) or the `#empty` slot (Vue) puts your own there, such as a [Skeleton](https://shapeon.onlibs.dev/components/skeleton). Given only while `loading`, as here, the texts come back when nothing is found.

```tsx [React]
<DataTable
  rows={rows}
  columns={columns}
  label="Orders"
  server={{ total }}
  loading={loading}
  empty={loading ? <Skeleton style={{ inlineSize: '60%' }} /> : undefined}
/>
```

```vue [Vue]
<DataTable :rows="rows" :columns="columns" label="Orders" :server="{ total }" :loading="loading">
  <template v-if="loading" #empty>
    <Skeleton :style="{ inlineSize: '60%' }" />
  </template>
</DataTable>
```

### With a server

When the rows are many, a server orders, finds, filters and pages them. Give `server` with how many rows match, `{ total }`, and the rows of the page: the table shows them as they came, and its query (`query` with `onQueryChange`, `v-model:query` in Vue) says which page to ask for. `loading` tells screen readers the table is busy, holds the pages, and says "Loading…" while the table has no rows yet. Before the first answer the count is not known, so a page from the address is asked for as it is; once `loading` is `false` and the server has given its count, a page past the last goes to the last. The core's `dataTableRows` runs in Node too, so a server in JavaScript can answer with the same rules as the browser.

React:

```tsx
import { DataTable, type DataTableColumn, type DataTableQuery } from '@shapeon/react/data-table'
import { useEffect, useState } from 'react'
import { type Order, ordersFrom } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end' },
]

export function OrdersOnAServer() {
  const [query, setQuery] = useState<Partial<DataTableQuery>>({ pageSize: 5 })
  const [page, setPage] = useState<{ rows: Order[]; total: number }>({ rows: [], total: 0 })
  const [loading, setLoading] = useState(true)
  // Each new query asks again; the answer to the one before is not waited for.
  useEffect(() => {
    const asking = new AbortController()
    setLoading(true)
    ordersFrom(query, asking.signal).then(
      (next) => {
        setPage(next)
        setLoading(false)
      },
      () => {},
    )
    return () => asking.abort()
  }, [query])
  return (
    <DataTable
      rows={page.rows}
      columns={columns}
      label="Orders on a server"
      searchable
      server={{ total: page.total }}
      loading={loading}
      query={query}
      onQueryChange={setQuery}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { DataTable, type DataTableColumn, type DataTableQuery } from '@shapeon/vue/data-table'
import { ref, shallowRef, watch } from 'vue'
import { type Order, ordersFrom } from './data'

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'city', label: 'City', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end' },
]
const query = ref<Partial<DataTableQuery>>({ pageSize: 5 })
const page = shallowRef<{ rows: Order[]; total: number }>({ rows: [], total: 0 })
const loading = ref(true)
// Each new query asks again; the answer to the one before is not waited for.
watch(
  query,
  (now, _, onCleanup) => {
    const asking = new AbortController()
    onCleanup(() => asking.abort())
    loading.value = true
    ordersFrom(now, asking.signal).then(
      (next) => {
        page.value = next
        loading.value = false
      },
      () => {},
    )
  },
  { immediate: true },
)
</script>

<template>
  <DataTable
    v-model:query="query"
    :rows="page.rows"
    :columns="columns"
    label="Orders on a server"
    searchable
    :server="{ total: page.total }"
    :loading="loading"
  />
</template>
```

`onQueryChange` also gives a `signal` that ends when the query changes again: pass it to `fetch` when you ask from the handler. While a search is typed, wait a moment with the same signal before you ask, so that only the last text reaches the server.

A server that pages with a cursor instead of numbers gives `{ nextCursor }`, `null` on the last page. The query then carries the `cursor` of the page to ask for. The table keeps the cursors of the pages it has seen, to go back, until the order, the search, a filter or the page size changes; from an address with no pages seen before it, it goes back to the first. With no cursor, the page is the first. There is no count to say, so screen readers hear only that nothing was found.

```ts
const answer = await fetch(`/api/orders?after=${query.cursor ?? ''}`, { signal })
const { rows, next } = await answer.json()
// The table gets `rows`, and `server: { nextCursor: next }`.
```

With a server, the selection keeps the keys of rows on other pages: give each row a key of its own (`rowKey`, by default `id`). A row without one cannot be selected, as its place on one page is another row's on the next.

### With the parts

`DataTableRoot` holds the state; `DataTableSearch`, `DataTableTable`, `DataTableHead`, `DataTableSelectAll`, `DataTableHeaderCell`, `DataTableBody`, `DataTableRow`, `DataTableRowSelect`, `DataTableCell`, `DataTableEmpty` and `DataTablePagination` draw it, each with its default content when it has none of its own. `useDataTable` gives the state and the attributes for markup of your own.

## Accessibility

The table is a `<table>` with its head and its cells, named by `label`. A header that orders has a button and `aria-sort` on its cell. After a search or a filter, screen readers hear how many rows there are now. When no row is left, one cell across the columns says so: "No rows yet", or "Nothing found" after a search; both come from the [texts](https://shapeon.onlibs.dev/guide/texts). The box of a row is named after its first cell ("Select Ali Valiyev"), the one in the header "Select the rows of this page"; it shows "some" when part of the page is selected. The pages are a [Pagination](https://shapeon.onlibs.dev/components/pagination) named after the table, so that two tables on a page are told apart. A virtual table says how many rows there are in all (`aria-rowcount`) and the place of each row drawn (`aria-rowindex`). The box of a virtual table, and of one wider than its box, is a region named after the table, which scrolls by keyboard too.

| Key | Does |
|---|---|
| Tab | Moves to the search, the buttons of the headers, the boxes, then the pages. |
| Enter, Space | On a header: orders by its column. |
| Space | On a box: selects its row, or the rows of the page. |

## Styling

| Part | Element | States |
|---|---|---|
| `data-table-root` | `<div>` | `data-loading`; with the kit, `data-size="sm"` from you |
| `data-table-viewport` | `<div>` | `data-virtual`; `role="region"` while it scrolls |
| `input data-table-search` | `<input>` | |
| `data-table-table` | `<table>` | `aria-busy` |
| `data-table-head` | `<thead>` | |
| `data-table-header-cell` | `<th>` | `aria-sort`, `data-sortable`, `data-align` |
| `data-table-sort-trigger` | `<button>` | `data-direction`: `asc`, `desc`, `none` |
| `data-table-sort-indicator` | `<span>` | `data-direction` |
| `data-table-body` | `<tbody>` | |
| `data-table-select-all-cell`, `data-table-select-cell` | `<th>`, `<td>` | |
| `data-table-select` | `<input type="checkbox">` | `data-state`: `checked`, `unchecked`, `indeterminate` |
| `data-table-row` | `<tr>` | `data-selected` |
| `data-table-cell` | `<td>` | `data-align` |
| `data-table-empty`, `data-table-empty-cell` | `<tr>`, `<td>` | |
| `data-table-space`, `data-table-space-cell` | `<tr>`, `<td>` | the room of the rows not drawn |

## API

### DataTable

React:

A whole data table in one element: the search when `searchable`, the table, its pages.

| Prop | Type | Description |
|---|---|---|
| `columns` (required) | `readonly DataTableColumn<Row>[]` | The columns. Keep the array the same between renders (outside the component, or in `useMemo`): a new one works the rows out again. |
| `onQueryChange` | `(query: DataTableQuery, context: { signal: AbortSignal; }) => void` | Called with the new query: a sort, a search, a filter, a page. `signal` ends when the table asks for another query, and when it goes away: for the rows a server may still be sending. |
| `onSelectedChange` | `(keys: string[]) => void` | Called with the keys of the selected rows. |
| `label` | `string` | The name of the table for screen readers, when no heading names it. |
| `loading` | `boolean` | Rows are on their way: the table says it is busy, and its pages wait. |
| `name` | `string` | Sends the keys of the selected rows with a form, one field each under this name. |
| `virtual` | `boolean \| { rowHeight?: number \| undefined; overscan?: number \| undefined; }` | All rows that match in one box that scrolls, with only those in view drawn: for many thousands of rows, in place of pages. Rows have one height, measured from the first one drawn; `rowHeight` is the guess before that. Not with `server`, which gives pages. |
| `rows` (required) | `readonly Row[]` | All rows, in the order they came. Give a new array when they change, or change them in place in Vue. |
| `rowKey` | `string \| ((row: Row) => string \| number)` | What tells the rows apart: the key of a field, or a function. Default: `id`, else the place of the row in `rows`. The selection keeps these keys: give one that stays when rows change. |
| `selectable` | `boolean` | Shows a box to select each row, and one in the header for the rows of the page. |
| `selected` | `readonly (string \| number)[]` | The keys of the selected rows, to control them: set them with the change handler. |
| `defaultSelected` | `readonly (string \| number)[]` | The keys of the rows selected at first, when `selected` is not set. |
| `server` | `DataTableServer` | The rows come from a server, already ordered, found, filtered and paged for the query, and are shown as they came. `total`: how many rows match, for numbered pages. `nextCursor`: for a server that pages with a cursor, that of the next page, or `null` on the last. |
| `query` | `Partial<DataTableQuery>` | The query, to control it: set it with the change handler. |
| `defaultQuery` | `Partial<DataTableQuery>` | The query at first, when `query` is not set: a sort, a page size, filters. |
| `locale` | `string` | The language of the order of text. Default: the provider's, else `en-US`. |
| `searchLabel` | `string` | The name of the search field. Default: the provider's texts, else `Search`. |
| `api` | `UseDataTableReturn<Row>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `empty` | `ReactNode` | What the table shows when there are no rows, in place of the texts. |
| `searchable` | `boolean` | Shows a search field over the table. |

Vue:

A whole data table in one element: the search when `searchable`, the table, its pages. A cell of a column is drawn by the `cell-<key>` slot, its header by `header-<key>`.

| Prop | Type | Description |
|---|---|---|
| `rows` (required) | `readonly Row[]` | All rows, in the order they came. Give a new array when they change, or change them in place in Vue. |
| `columns` (required) | `readonly CoreColumn<Row>[] & readonly DataTableColumn<Row>[]` | The columns: how to read, order, find and filter each value. |
| `rowKey` | `string \| ((row: Row) => string \| number)` | What tells the rows apart: the key of a field, or a function. Default: `id`, else the place of the row in `rows`. The selection keeps these keys: give one that stays when rows change. |
| `selectable` | `boolean` | Shows a box to select each row, and one in the header for the rows of the page. |
| `selected` | `readonly (string \| number)[]` | The keys of the selected rows, to control them: set them with the change handler. |
| `defaultSelected` | `readonly (string \| number)[]` | The keys of the rows selected at first, when `selected` is not set. |
| `name` | `string` | Sends the keys of the selected rows with a form, one field each under this name. |
| `server` | `DataTableServer` | The rows come from a server, already ordered, found, filtered and paged for the query, and are shown as they came. `total`: how many rows match, for numbered pages. `nextCursor`: for a server that pages with a cursor, that of the next page, or `null` on the last. |
| `loading` | `boolean` | Rows are on their way: the table says it is busy, and its pages wait. |
| `virtual` | `boolean \| { rowHeight?: number \| undefined; overscan?: number \| undefined; }` | All rows that match in one box that scrolls, with only those in view drawn: for many thousands of rows, in place of pages. Rows have one height, measured from the first one drawn; `rowHeight` is the guess before that. Not with `server`, which gives pages. |
| `query` | `Partial<DataTableQuery>` | The query, to control it: set it with the change handler. |
| `defaultQuery` | `Partial<DataTableQuery>` | The query at first, when `query` is not set: a sort, a page size, filters. |
| `locale` | `string` | The language of the order of text. Default: the provider's, else `en-US`. |
| `label` | `string` | The name of the table for screen readers, when no heading names it. |
| `searchLabel` | `string` | The name of the search field. Default: the provider's texts, else `Search`. |
| `api` | `UseDataTableReturn<Row> \| (DataTableApi<Row, HTMLAttributes> & { columns: readonly DataTableColumn<Row>[]; rowHeight: number; setView(view: DataTableView): void; })` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `onUpdate:query` | `(query: DataTableQuery) => void` | For `v-model:query`. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |
| `searchable` | `boolean` | Shows a search field over the table. |

### DataTableRoot

React:

Holds the state. Renders a `<div>` around the table and what goes with it; without children, the table and its pages.

| Prop | Type | Description |
|---|---|---|
| `columns` (required) | `readonly DataTableColumn<Row>[]` | The columns. Keep the array the same between renders (outside the component, or in `useMemo`): a new one works the rows out again. |
| `onQueryChange` | `(query: DataTableQuery, context: { signal: AbortSignal; }) => void` | Called with the new query: a sort, a search, a filter, a page. `signal` ends when the table asks for another query, and when it goes away: for the rows a server may still be sending. |
| `onSelectedChange` | `(keys: string[]) => void` | Called with the keys of the selected rows. |
| `label` | `string` | The name of the table for screen readers, when no heading names it. |
| `loading` | `boolean` | Rows are on their way: the table says it is busy, and its pages wait. |
| `name` | `string` | Sends the keys of the selected rows with a form, one field each under this name. |
| `virtual` | `boolean \| { rowHeight?: number \| undefined; overscan?: number \| undefined; }` | All rows that match in one box that scrolls, with only those in view drawn: for many thousands of rows, in place of pages. Rows have one height, measured from the first one drawn; `rowHeight` is the guess before that. Not with `server`, which gives pages. |
| `rows` (required) | `readonly Row[]` | All rows, in the order they came. Give a new array when they change, or change them in place in Vue. |
| `rowKey` | `string \| ((row: Row) => string \| number)` | What tells the rows apart: the key of a field, or a function. Default: `id`, else the place of the row in `rows`. The selection keeps these keys: give one that stays when rows change. |
| `selectable` | `boolean` | Shows a box to select each row, and one in the header for the rows of the page. |
| `selected` | `readonly (string \| number)[]` | The keys of the selected rows, to control them: set them with the change handler. |
| `defaultSelected` | `readonly (string \| number)[]` | The keys of the rows selected at first, when `selected` is not set. |
| `server` | `DataTableServer` | The rows come from a server, already ordered, found, filtered and paged for the query, and are shown as they came. `total`: how many rows match, for numbered pages. `nextCursor`: for a server that pages with a cursor, that of the next page, or `null` on the last. |
| `query` | `Partial<DataTableQuery>` | The query, to control it: set it with the change handler. |
| `defaultQuery` | `Partial<DataTableQuery>` | The query at first, when `query` is not set: a sort, a page size, filters. |
| `locale` | `string` | The language of the order of text. Default: the provider's, else `en-US`. |
| `searchLabel` | `string` | The name of the search field. Default: the provider's texts, else `Search`. |
| `api` | `UseDataTableReturn<Row>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `empty` | `ReactNode` | What the table shows when there are no rows, in place of the texts. |

Vue:

Holds the state. Renders a `<div>` around the table and what goes with it; without a slot, the table and its pages.

| Prop | Type | Description |
|---|---|---|
| `rows` (required) | `readonly Row[]` | All rows, in the order they came. Give a new array when they change, or change them in place in Vue. |
| `columns` (required) | `readonly CoreColumn<Row>[] & readonly DataTableColumn<Row>[]` | The columns: how to read, order, find and filter each value. |
| `rowKey` | `string \| ((row: Row) => string \| number)` | What tells the rows apart: the key of a field, or a function. Default: `id`, else the place of the row in `rows`. The selection keeps these keys: give one that stays when rows change. |
| `selectable` | `boolean` | Shows a box to select each row, and one in the header for the rows of the page. |
| `selected` | `readonly (string \| number)[]` | The keys of the selected rows, to control them: set them with the change handler. |
| `defaultSelected` | `readonly (string \| number)[]` | The keys of the rows selected at first, when `selected` is not set. |
| `name` | `string` | Sends the keys of the selected rows with a form, one field each under this name. |
| `server` | `DataTableServer` | The rows come from a server, already ordered, found, filtered and paged for the query, and are shown as they came. `total`: how many rows match, for numbered pages. `nextCursor`: for a server that pages with a cursor, that of the next page, or `null` on the last. |
| `loading` | `boolean` | Rows are on their way: the table says it is busy, and its pages wait. |
| `virtual` | `boolean \| { rowHeight?: number \| undefined; overscan?: number \| undefined; }` | All rows that match in one box that scrolls, with only those in view drawn: for many thousands of rows, in place of pages. Rows have one height, measured from the first one drawn; `rowHeight` is the guess before that. Not with `server`, which gives pages. |
| `query` | `Partial<DataTableQuery>` | The query, to control it: set it with the change handler. |
| `defaultQuery` | `Partial<DataTableQuery>` | The query at first, when `query` is not set: a sort, a page size, filters. |
| `locale` | `string` | The language of the order of text. Default: the provider's, else `en-US`. |
| `label` | `string` | The name of the table for screen readers, when no heading names it. |
| `searchLabel` | `string` | The name of the search field. Default: the provider's texts, else `Search`. |
| `api` | `UseDataTableReturn<Row> \| (DataTableApi<Row, HTMLAttributes> & { columns: readonly DataTableColumn<Row>[]; rowHeight: number; setView(view: DataTableView): void; })` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `onUpdate:query` | `(query: DataTableQuery) => void` | For `v-model:query`. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### DataTableSearch

React:

The search field. Each word is found in any column that is searched.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableTable

React:

The `<table>`. Without children, its head and its body.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableViewport

React:

The box around the table, which scrolls across when the table is wider. A virtual table also scrolls down in it: give it a height (the kit gives `30rem`). It reads how far it is scrolled, its size and that of a row, and which row has the focus.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableHead

React:

The `<thead>` with its row. Without children, a header cell for each column.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableHeaderCell

React:

The header of a column, `aria-sort` on it. A column that can be ordered gets a button: a click orders by it, up, down, then as the rows came. Children take the place of the label.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `DataTableColumn<never>` | The column of this header. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableBody

React:

The `<tbody>`. Without children, the rows of the page, or the empty row when there are none.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableRow

React:

One row. Without children, a cell for each column.

| Prop | Type | Description |
|---|---|---|
| `row` (required) | `unknown` | The row of data. |
| `index` | `number` | Its place in all the rows that match, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableCell

React:

One cell. Without children, the column's `cell`, else its value as text.

| Prop | Type | Description |
|---|---|---|
| `column` (required) | `DataTableColumn<never>` | The column of this cell. |
| `row` (required) | `unknown` | The row of this cell. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableSelectAll

React:

The header cell with the box that selects every row of the page, or none.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableRowSelect

React:

The cell with the box that selects one row.

| Prop | Type | Description |
|---|---|---|
| `row` (required) | `unknown` | The row that this box selects. |
| `index` | `number` | Its place in all the rows that match, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTableEmpty

React:

The row in the place of the rows when there are none: one cell across the columns. Without children, the root's `empty`, else the texts: "No rows yet", or "Nothing found" after a search or a filter.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DataTablePagination

React:

The pages of the table: a `Pagination` on its state. Nothing while all rows fit on one page.

| Prop | Type | Description |
|---|---|---|
| `label` | `string` | The name of the whole for screen readers. Default: the provider's texts, else `Pagination`. |
| `disabled` | `boolean` | Nothing can be pressed, for example while a page loads. The focus stays. |
| `as` | `"nav"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |
| `linkAs` | `ElementType` | With `href`: the link of your router, which takes `href`. Default `a`. |
| `href` | `string \| ((page: number) => string)` | Makes links instead of buttons, which search engines follow: `href="?page={page}"`, or a function. The address then decides the page: give it back as `page`. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 1. |
| `siblings` | `number` | How many pages are shown on each side of the current one. Default 1. |
| `boundaries` | `number` | How many pages are always shown at the start and at the end. Default 1. |
| `previousLabel` | `string` | Default: the provider's texts, else `Previous page`. |
| `nextLabel` | `string` | Default: the provider's texts, else `Next page`. |
| `pageLabel` | `string` | The name of one page. Default: the provider's texts, else `Page {page}`. |
| `previous` | `ReactNode` | What the button to the page before shows, such as an icon: `‹` when left out. |
| `next` | `ReactNode` | What the button to the page after shows: `›` when left out. |
| `ellipsis` | `ReactNode` | What stands for the pages left out: `…` when left out. |

Vue:

Not in Vue.

### useDataTable

React:

The data table without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `query` (required) | `DataTableQuery` | The query now. |
| `matched` (required) | `readonly Row[]` | The rows that match on every page, in order; with a server, the rows it gave. |
| `loading` (required) | `boolean` | Rows are on their way from a server. |
| `virtual` (required) | `boolean` | All rows scroll in one box, and only those in view are drawn. |
| `rowIndexes` (required) | `number[]` | The place of each row of the page among the rows that match, from 0. |
| `setQuery` (required) | `(query: DataTableQuery) => void` | Sets the whole query: the change handler is called. |
| `toggleSort` (required) | `(key: string) => void` | Orders by a column: up, down, then as the rows came. |
| `setSort` (required) | `(sort: DataTableSort \| null) => void` | Sets the order, or `null` for the order the rows came in. |
| `setSearch` (required) | `(search: string) => void` | Sets the text to find. |
| `setFilter` (required) | `(key: string, value: unknown) => void` | Sets one filter; an empty value takes it off. |
| `setPage` (required) | `(page: number) => void` | Goes to a page. |
| `setPageSize` (required) | `(pageSize: number) => void` | Sets the number of rows on a page. |
| `keyOf` (required) | `(row: Row, index: number) => string` | The key of a row, from `rowKey`. |
| `keys` (required) | `string[]` | The keys of the rows of the page, in order, each one once: a repeated key gets its place. |
| `selectable` (required) | `boolean` | Whether each row has a box to select it. |
| `selected` (required) | `string[]` | The keys of the selected rows, on every page, that are still in `rows`, in their order. |
| `selectedRows` (required) | `Row[]` | The selected rows, in the order of `rows`. |
| `isSelected` (required) | `(key: string \| number) => boolean` | Whether the row of a key is selected. |
| `toggleSelected` (required) | `(key: string \| number) => void` | Selects the row of a key, or takes it out of the selection. |
| `toggleAllSelected` (required) | `() => void` | Selects every row of the page, or none of them when all already are. |
| `setSelected` (required) | `(keys: readonly (string \| number)[]) => void` | Sets the selection: the keys of the rows. The change handler gets them in the order of the rows. |
| `clearSelection` (required) | `() => void` | Selects no row. |
| `allSelected` (required) | `boolean \| "indeterminate"` | All rows of the page are selected (`true`), some (`'indeterminate'`), or none (`false`). |
| `hiddenInputs` (required) | `{ name: string; value: string; }[]` | The fields that send the selection with a form: render them in the root. |
| `getSelectAllCellProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your select-all-cell element. |
| `getSelectAllProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your select-all element. |
| `getSelectCellProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your select-cell element. |
| `getSelectProps` (required) | `(row: Row, key: string) => HTMLAttributes<HTMLElement>` | Attributes for your select element. |
| `statusText` (required) | `string` | What screen readers hear after the search or a filter changes; render it in the root. |
| `emptyText` (required) | `string` | What the table shows when no row is there or none matches; empty while there are rows. |
| `pagesLabel` (required) | `string` | The name of the table's pages for screen readers: each landmark has a name of its own. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getViewportProps` (required) | `(scrolls?: boolean) => HTMLAttributes<HTMLElement>` | The box around the table. A virtual table scrolls in it, down and across; another one only across, when it is wider than the box. `scrolls`: the box is narrower than the table, as the adapter measures it. A box that scrolls is a named region that takes the focus, to scroll by keyboard; a box that does not scroll clips nothing. |
| `getSpaceProps` (required) | `(height: number) => HTMLAttributes<HTMLElement>` | Empty space for the rows of a virtual table that are not drawn, in pixels. |
| `getSpaceCellProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your space-cell element. |
| `getSearchProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your search element. |
| `getStatusProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your status element. |
| `getTableProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your table element. |
| `getHeadProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your head element. |
| `getHeaderRowProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your header-row element. |
| `getHeaderCellProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes<HTMLElement>` | Attributes for your header-cell element. |
| `getSortTriggerProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes<HTMLElement>` | Attributes for your sort-trigger element. |
| `getSortIndicatorProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes<HTMLElement>` | Attributes for your sort-indicator element. |
| `getBodyProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your body element. |
| `getRowProps` (required) | `(row: Row, index: number) => HTMLAttributes<HTMLElement>` | Attributes for your row element. |
| `getCellProps` (required) | `(column: CoreColumn<Row>, row: Row) => HTMLAttributes<HTMLElement>` | Attributes for your cell element. |
| `getEmptyProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your empty element. |
| `getEmptyCellProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your empty-cell element. |
| `rows` (required) | `Row[]` | The rows of the page. |
| `total` (required) | `number` | How many rows match, on every page; `NaN` when a server pages with a cursor and does not say. |
| `pageCount` (required) | `number` | How many pages there are: 1 at least. |
| `page` (required) | `number` | The page shown, within 1 and `pageCount`. |
| `columns` (required) | `readonly DataTableColumn<Row>[]` | The columns, as given. |
| `rowHeight` (required) | `number` | With `virtual`: the height of a row, measured, else the guess. |
| `setView` (required) | `(view: DataTableView) => void` | With `virtual`: what the box that scrolls says, for the rows to draw. `keep` is the place of the row with the focus, drawn wherever it is; `null` when none has it. |

Vue:

The data table without components: bind the attributes to your own elements with `v-bind`. Rows may change in place: the rows that match are worked out again, and only then. For many thousands of rows, keep them in a `shallowRef`, so that Vue does not watch each one, and give it a new array when they change (`rows.value = [...rows.value, order]`); after a change in place, call `triggerRef(rows)`.

| Returns | Type | Description |
|---|---|---|
| `query` (required) | `DataTableQuery` | The query now. |
| `matched` (required) | `readonly Row[]` | The rows that match on every page, in order; with a server, the rows it gave. |
| `loading` (required) | `boolean` | Rows are on their way from a server. |
| `virtual` (required) | `boolean` | All rows scroll in one box, and only those in view are drawn. |
| `rowIndexes` (required) | `number[]` | The place of each row of the page among the rows that match, from 0. |
| `setQuery` (required) | `(query: DataTableQuery) => void` | Sets the whole query: the change handler is called. |
| `toggleSort` (required) | `(key: string) => void` | Orders by a column: up, down, then as the rows came. |
| `setSort` (required) | `(sort: DataTableSort \| null) => void` | Sets the order, or `null` for the order the rows came in. |
| `setSearch` (required) | `(search: string) => void` | Sets the text to find. |
| `setFilter` (required) | `(key: string, value: unknown) => void` | Sets one filter; an empty value takes it off. |
| `setPage` (required) | `(page: number) => void` | Goes to a page. |
| `setPageSize` (required) | `(pageSize: number) => void` | Sets the number of rows on a page. |
| `keyOf` (required) | `(row: Row, index: number) => string` | The key of a row, from `rowKey`. |
| `keys` (required) | `string[]` | The keys of the rows of the page, in order, each one once: a repeated key gets its place. |
| `selectable` (required) | `boolean` | Whether each row has a box to select it. |
| `selected` (required) | `string[]` | The keys of the selected rows, on every page, that are still in `rows`, in their order. |
| `selectedRows` (required) | `Row[]` | The selected rows, in the order of `rows`. |
| `isSelected` (required) | `(key: string \| number) => boolean` | Whether the row of a key is selected. |
| `toggleSelected` (required) | `(key: string \| number) => void` | Selects the row of a key, or takes it out of the selection. |
| `toggleAllSelected` (required) | `() => void` | Selects every row of the page, or none of them when all already are. |
| `setSelected` (required) | `(keys: readonly (string \| number)[]) => void` | Sets the selection: the keys of the rows. The change handler gets them in the order of the rows. |
| `clearSelection` (required) | `() => void` | Selects no row. |
| `allSelected` (required) | `boolean \| "indeterminate"` | All rows of the page are selected (`true`), some (`'indeterminate'`), or none (`false`). |
| `hiddenInputs` (required) | `{ name: string; value: string; }[]` | The fields that send the selection with a form: render them in the root. |
| `getSelectAllCellProps` (required) | `() => HTMLAttributes` | Attributes for your select-all-cell element. |
| `getSelectAllProps` (required) | `() => HTMLAttributes` | Attributes for your select-all element. |
| `getSelectCellProps` (required) | `() => HTMLAttributes` | Attributes for your select-cell element. |
| `getSelectProps` (required) | `(row: Row, key: string) => HTMLAttributes` | Attributes for your select element. |
| `statusText` (required) | `string` | What screen readers hear after the search or a filter changes; render it in the root. |
| `emptyText` (required) | `string` | What the table shows when no row is there or none matches; empty while there are rows. |
| `pagesLabel` (required) | `string` | The name of the table's pages for screen readers: each landmark has a name of its own. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getViewportProps` (required) | `(scrolls?: boolean) => HTMLAttributes` | The box around the table. A virtual table scrolls in it, down and across; another one only across, when it is wider than the box. `scrolls`: the box is narrower than the table, as the adapter measures it. A box that scrolls is a named region that takes the focus, to scroll by keyboard; a box that does not scroll clips nothing. |
| `getSpaceProps` (required) | `(height: number) => HTMLAttributes` | Empty space for the rows of a virtual table that are not drawn, in pixels. |
| `getSpaceCellProps` (required) | `() => HTMLAttributes` | Attributes for your space-cell element. |
| `getSearchProps` (required) | `() => HTMLAttributes` | Attributes for your search element. |
| `getStatusProps` (required) | `() => HTMLAttributes` | Attributes for your status element. |
| `getTableProps` (required) | `() => HTMLAttributes` | Attributes for your table element. |
| `getHeadProps` (required) | `() => HTMLAttributes` | Attributes for your head element. |
| `getHeaderRowProps` (required) | `() => HTMLAttributes` | Attributes for your header-row element. |
| `getHeaderCellProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes` | Attributes for your header-cell element. |
| `getSortTriggerProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes` | Attributes for your sort-trigger element. |
| `getSortIndicatorProps` (required) | `(column: CoreColumn<Row>) => HTMLAttributes` | Attributes for your sort-indicator element. |
| `getBodyProps` (required) | `() => HTMLAttributes` | Attributes for your body element. |
| `getRowProps` (required) | `(row: Row, index: number) => HTMLAttributes` | Attributes for your row element. |
| `getCellProps` (required) | `(column: CoreColumn<Row>, row: Row) => HTMLAttributes` | Attributes for your cell element. |
| `getEmptyProps` (required) | `() => HTMLAttributes` | Attributes for your empty element. |
| `getEmptyCellProps` (required) | `() => HTMLAttributes` | Attributes for your empty-cell element. |
| `rows` (required) | `Row[]` | The rows of the page. |
| `total` (required) | `number` | How many rows match, on every page; `NaN` when a server pages with a cursor and does not say. |
| `pageCount` (required) | `number` | How many pages there are: 1 at least. |
| `page` (required) | `number` | The page shown, within 1 and `pageCount`. |
| `columns` (required) | `readonly DataTableColumn<Row>[]` | The columns, as given. |
| `rowHeight` (required) | `number` | With `virtual`: the height of a row, measured, else the guess. |
| `setView` (required) | `(view: DataTableView) => void` | With `virtual`: what the box that scrolls says, for the rows to draw. `keep` is the place of the row with the focus, drawn wherever it is; `null` when none has it. |
