# Carousel

Slides that scroll: banners, a row of cards, the photos of a product.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

## When to use

Use `Carousel` for things of one kind that do not all fit and are fine to see a few at a time: offers on a home page, the photos of a product, related products. Content that everyone must see, such as an important message, does not belong in one: most people see only the first slide. For a short list that fits, show it all.

## How it works

The slides are a row that the browser scrolls, with its own scroll snapping: a finger swipes it, a trackpad scrolls it, and it works before the scripts have loaded. The arrows, the indicators and the keys move it a page at a time.

## Examples

### Try the options

Choose how many slides, how it goes round and how it looks, and copy the code: only what differs from the defaults is written.

### A row of cards

`slidesPerPage` sets how many slides show at a time, `spacing` the space between them (pixels, or a length such as `1rem`). A page moves by as many slides as show; `slidesPerMove` moves by fewer.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      slidesPerPage={3}
      spacing={16}
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" :slides-per-page="3" :spacing="16" :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Arrows over the slides

`data-controls="overlay"` puts the arrows over the sides of the slides, as the photos of a product often have them; an arrow with nothing to show hides. By default they stand under the slides, beside the indicators.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Photos of the product"
      data-controls="overlay"
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Photos of the product" data-controls="overlay" :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Autoplay

`autoplay` moves on by itself every 4 seconds, or `{ delay: 6000 }`. It goes round without end (`loop="infinite"`): after the last page comes the first, from the same side. It stays fair to the user:

- It does not start where the user asked the system to reduce motion; the play button starts it.
- It stops while the pointer is over the carousel and goes on when it leaves; its button starts it at once.
- It stops for good once the focus comes into the carousel, until the user starts it again with the button.
- It stops while the tab is hidden and goes on when the tab is shown.
- The play and pause button always shows with `autoplay`, named from the texts.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      autoplay
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" autoplay :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Round and round

`loop="infinite"` goes on as if the slides went round: after the last page comes the first, from the same side, and back from the first comes the last. The carousel copies the first slides after the last one and glides onto them, then stands on the slides themselves, the same picture; the copies are hidden from screen readers and never take the focus.

A press moves by the same number of slides all the way round. Five slides two at a time go 1–2, 3–4, 5–1, 2–3, 4–5: the carousel can stop at every slide then, and has an indicator for each. Six slides two at a time stop at every second one and have three.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      slidesPerPage={2}
      spacing={12}
      loop="infinite"
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" :slides-per-page="2" :spacing="12" loop="infinite" :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Back to the start

`loop` (or `loop="rewind"`) scrolls back over every slide from the last page to the first, and from the first to the last. Without `loop` the arrows stop at the ends.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      slidesPerPage={2}
      spacing={12}
      loop="rewind"
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" :slides-per-page="2" :spacing="12" loop="rewind" :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Out to the screen's edges, faded

`data-bleed` lets the row go on past the page's column to the screen's edges: the slides stop at the column's edges, as the rest of the page, and the next ones show beside it. `data-fade` fades that part out, from the column's edge to nothing at the screen's edge. Here `--shapeon-carousel-gutter` stops it at the edges of the example's box; in a page leave it out.

The row is as wide as the screen with its scrollbar: give the page `body { overflow-x: clip }`, or Windows shows a sideways scroll of a few pixels.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'
import type { CSSProperties } from 'react'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

// In a page, leave the gutter out: the row goes on to the screen's edges. Here it stops at the
// edges of the example's box.
const box = { '--shapeon-carousel-gutter': '24px' } as CSSProperties

export function Offers() {
  return (
    <Carousel
      aria-label="Offers of the week"
      items={slides}
      slidesPerPage={2}
      spacing={16}
      loop="infinite"
      data-bleed
      data-fade
      style={box}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <!-- In a page, leave the gutter out: the row goes on to the screen's edges. Here it stops at the
       edges of this box. -->
  <Carousel
    aria-label="Offers of the week"
    :items="slides"
    :slides-per-page="2"
    :spacing="16"
    loop="infinite"
    data-bleed
    data-fade
    style="--shapeon-carousel-gutter: 24px"
  >
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Slides of their own width

`autoSize` gives each slide the width of its content, for a row of categories or tags. Those widths are known only in the browser, so leave the indicators out, as here: the server cannot know how many there will be. `data-fade` alone fades a strip of `--shapeon-carousel-fade` (3rem) on a side that has more to see.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const categories = [
  'Phones',
  'Laptops',
  'Tablets',
  'Watches',
  'Headphones',
  'Cameras',
  'Speakers',
  'Consoles',
  'Monitors',
  'Keyboards',
  'Printers',
  'Chargers',
]

export function Categories() {
  return (
    <Carousel
      aria-label="Categories"
      items={categories}
      spacing={8}
      autoSize
      indicators={false}
      data-fade
      renderItem={(item) => (
        <button type="button" className="chip">
          {item}
        </button>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const categories = [
  'Phones',
  'Laptops',
  'Tablets',
  'Watches',
  'Headphones',
  'Cameras',
  'Speakers',
  'Consoles',
  'Monitors',
  'Keyboards',
  'Printers',
  'Chargers',
]
</script>

<template>
  <Carousel aria-label="Categories" :items="categories" :spacing="8" auto-size :indicators="false" data-fade>
    <template #item="{ item }">
      <button type="button" class="chip">{{ item }}</button>
    </template>
  </Carousel>
</template>
```

### A column

`orientation="vertical"` stacks the slides; the up and down arrows move them. The kit gives the column a height of `--shapeon-carousel-height` (18rem).

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function News() {
  return (
    <Carousel
      aria-label="News"
      items={slides}
      orientation="vertical"
      slidesPerPage={2}
      spacing={12}
      renderItem={(item) => (
        <div className="slide tall" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="News" :items="slides" orientation="vertical" :slides-per-page="2" :spacing="12">
    <template #item="{ item }">
      <div class="slide tall" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Thumbnails

With the parts, an indicator can hold a picture of its slide: a gallery with thumbnails. The kit draws the thumbnail of the page that shows clear and ringed.

React:

```tsx
import {
  CarouselControl,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselItemGroup,
  CarouselNextTrigger,
  CarouselPrevTrigger,
  CarouselRoot,
} from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Gallery() {
  return (
    <CarouselRoot aria-label="Photos of the product" count={slides.length}>
      <CarouselItemGroup>
        {slides.map((slide, index) => (
          <CarouselItem key={slide.title} index={index}>
            <div className="slide" style={{ background: slide.color }}>
              {slide.title}
            </div>
          </CarouselItem>
        ))}
      </CarouselItemGroup>
      <CarouselControl>
        <CarouselPrevTrigger />
        <CarouselIndicatorGroup>
          {slides.map((slide, index) => (
            <CarouselIndicator key={slide.title} page={index}>
              <span className="thumb" style={{ background: slide.color }} />
            </CarouselIndicator>
          ))}
        </CarouselIndicatorGroup>
        <CarouselNextTrigger />
      </CarouselControl>
    </CarouselRoot>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import {
  CarouselControl,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselItemGroup,
  CarouselNextTrigger,
  CarouselPrevTrigger,
  CarouselRoot,
} from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <CarouselRoot aria-label="Photos of the product" :count="slides.length">
    <CarouselItemGroup>
      <CarouselItem v-for="(slide, index) in slides" :key="index" :index="index">
        <div class="slide" :style="{ background: slide.color }">{{ slide.title }}</div>
      </CarouselItem>
    </CarouselItemGroup>
    <CarouselControl>
      <CarouselPrevTrigger />
      <CarouselIndicatorGroup>
        <CarouselIndicator v-for="(slide, index) in slides" :key="index" :page="index">
          <span class="thumb" :style="{ background: slide.color }" />
        </CarouselIndicator>
      </CarouselIndicatorGroup>
      <CarouselNextTrigger />
    </CarouselControl>
  </CarouselRoot>
</template>
```

### From outside

`page` and `onPageChange` (React), or `v-model` (Vue), control the page. `CarouselProgressText` writes "3 / 5". Two carousels, such as a large one and a row of thumbnails, follow each other through one page.

React:

```tsx
import { Button } from '@shapeon/react/button'
import {
  CarouselItem,
  CarouselItemGroup,
  CarouselProgressText,
  CarouselRoot,
} from '@shapeon/react/carousel'
import { useState } from 'react'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  const [page, setPage] = useState(0)
  return (
    <CarouselRoot aria-label="Offers" count={slides.length} page={page} onPageChange={setPage}>
      <CarouselItemGroup>
        {slides.map((slide, index) => (
          <CarouselItem key={slide.title} index={index}>
            <div className="slide" style={{ background: slide.color }}>
              {slide.title}
            </div>
          </CarouselItem>
        ))}
      </CarouselItemGroup>
      <p>
        <CarouselProgressText /> ·{' '}
        <Button data-size="sm" onClick={() => setPage(0)}>
          First
        </Button>
        <Button data-size="sm" onClick={() => setPage(slides.length - 1)}>
          Last
        </Button>
      </p>
    </CarouselRoot>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import {
  CarouselItem,
  CarouselItemGroup,
  CarouselProgressText,
  CarouselRoot,
} from '@shapeon/vue/carousel'
import { ref } from 'vue'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
const page = ref(0)
</script>

<template>
  <CarouselRoot v-model="page" aria-label="Offers" :count="slides.length">
    <CarouselItemGroup>
      <CarouselItem v-for="(slide, index) in slides" :key="index" :index="index">
        <div class="slide" :style="{ background: slide.color }">{{ slide.title }}</div>
      </CarouselItem>
    </CarouselItemGroup>
    <p>
      <CarouselProgressText /> ·
      <Button data-size="sm" @click="page = 0">First</Button>
      <Button data-size="sm" @click="page = slides.length - 1">Last</Button>
    </p>
  </CarouselRoot>
</template>
```

### Dragging with a mouse

A finger swipes the slides and a trackpad scrolls them; `allowMouseDrag` lets a mouse drag them too. It is off by default: a drag over a slide would start where the user meant to select text or press a link.

React:

```tsx
import { Carousel } from '@shapeon/react/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]

export function Offers() {
  return (
    <Carousel
      aria-label="Offers"
      slidesPerPage={2}
      spacing={12}
      allowMouseDrag
      items={slides}
      renderItem={(item) => (
        <div className="slide" style={{ background: item.color }}>
          {item.title}
        </div>
      )}
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Carousel } from '@shapeon/vue/carousel'

const slides = [
  { title: 'New collection', color: 'linear-gradient(135deg, #f97316, #db2777)' },
  { title: 'Free delivery', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { title: '20% off', color: 'linear-gradient(135deg, #22c55e, #0d9488)' },
  { title: 'Gift cards', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
  { title: 'Product of the week', color: 'linear-gradient(135deg, #eab308, #f97316)' },
]
</script>

<template>
  <Carousel aria-label="Offers" :slides-per-page="2" :spacing="12" allow-mouse-drag :items="slides">
    <template #item="{ item }">
      <div class="slide" :style="{ background: item.color }">{{ item.title }}</div>
    </template>
  </Carousel>
</template>
```

### Pictures

Give the slides' pictures `loading="lazy"` and their size, so the browser loads them as they come near and the row does not jump. A zoom or a full-screen view is a [Dialog](https://shapeon.onlibs.dev/components/dialog) with a carousel in it.

## Accessibility

| Key | Does |
|---|---|
| →, ← | On an indicator: the next or the previous page (up and down in a column). Right to left with `dir="rtl"`. |
| Home, End | On an indicator: the first or the last page. |
| Tab | Through the buttons, and into the slides' own links and buttons; the browser scrolls a slide into view as its content takes the focus. |

The carousel is a `region` described as a carousel; name it with `aria-label`. Each slide is a `group` named from the texts, "3 of 5" (`uz` "5 tadan 3-slayd", `ru` "3 из 5"), and every slide stays readable: none is hidden from screen readers, as they all are in view a scroll away. The arrows, the indicators ("Go to slide 3", with `aria-current` on the one that shows) and the autoplay button are named from the texts. The copies of `loop="infinite"` are hidden from screen readers and never take the focus.

## Styling

| Part | Element | States |
|---|---|---|
| `carousel-root` | `<div>` | `data-orientation`, `data-can-scroll-prev`, `data-can-scroll-next`; `data-controls`, `data-bleed`, `data-fade` for the kit |
| `carousel-item-group` | `<div>` | `data-orientation`, `data-dragging` |
| `carousel-item` | `<div>` | `data-index`, `data-inview` (once the page runs) |
| `carousel-item-clone` | `<div>` | `data-index` of the slide it copies |
| `carousel-control` | `<div>` | |
| `carousel-prev-trigger`, `carousel-next-trigger` | `<button>` | `disabled` with nothing to show |
| `carousel-indicator-group` | `<div>` | |
| `carousel-indicator` | `<button>` | `aria-current="true"`, `data-current` |
| `carousel-autoplay-trigger` | `<button>` | `data-pressed` while it plays, `hidden` without `autoplay` |
| `carousel-progress-text` | `<span>` | |

Kit tokens: `--shapeon-carousel-gutter`, `--shapeon-carousel-fade`, `--shapeon-carousel-height`, and the icons `--shapeon-icon-play` and `--shapeon-icon-pause`.

## API

### Carousel

A whole carousel in one element: the slides, the arrows, the indicators, and the autoplay button when `autoplay` is on. Name it with `aria-label`.

React:

| Prop | Type | Description |
|---|---|---|
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `api` | `UseCarouselReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `id` | `string` | Id of the carousel. |
| `onPageChange` | `(page: number) => void` | Called with the page that shows, from 0. |
| `slidesPerPage` | `number` | How many slides show at a time. Default 1. |
| `slidesPerMove` | `number \| "auto"` | How many slides one step moves: a number, or `auto` for as many as show. Default `auto`. |
| `spacing` | `string \| number` | The space between two slides: pixels, or a length such as `1rem`. Default 0. |
| `padding` | `string \| number` | Room at each end, where the next and the slide before peek in: pixels, or a length. |
| `loop` | `boolean \| "rewind" \| "infinite"` | Past the last page to the first, and back. `infinite` goes on as if the slides went round: after the last comes the first, from the same side. `rewind` (or `true`) scrolls back over every slide to the first. Default: `infinite` with `autoplay`, else none. |
| `autoplay` | `boolean \| { delay: number; }` | Moves on by itself, every `delay` milliseconds (default 4000, at least 1000). It does not start where the user asked the system to reduce motion; it stops while the pointer is over it, and for good once the focus comes into it, until the user starts it with the autoplay button. |
| `allowMouseDrag` | `boolean` | Slides can be dragged with a mouse too, not only swiped. Default false. |
| `orientation` | `"horizontal" \| "vertical"` | How the slides stand. Default `horizontal`. |
| `autoSize` | `boolean` | Each slide as wide as its content, not a share of the width. |
| `page` | `number` | The page that shows, from 0. Set it together with the change handler to control it. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 0. |
| `items` (required) | `readonly Item[]` | The slides' data: one slide for each. |
| `renderItem` (required) | `(item: Item, index: number) => ReactNode` | A slide's content. |
| `indicators` | `boolean` | The indicators under the slides. Default true. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `api` | `UseCarouselReturn \| CarouselApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `id` | `string` | Id of the carousel. |
| `modelValue` | `number` | The page that shows, for `v-model`, from 0. |
| `onUpdate:modelValue` | `(page: number) => void` | Called with the page that shows, from 0. |
| `slidesPerPage` | `number` | How many slides show at a time. Default 1. |
| `slidesPerMove` | `number \| "auto"` | How many slides one step moves: a number, or `auto` for as many as show. Default `auto`. |
| `spacing` | `string \| number` | The space between two slides: pixels, or a length such as `1rem`. Default 0. |
| `padding` | `string \| number` | Room at each end, where the next and the slide before peek in: pixels, or a length. |
| `loop` | `boolean \| "rewind" \| "infinite"` | Past the last page to the first, and back. `infinite` goes on as if the slides went round: after the last comes the first, from the same side. `rewind` (or `true`) scrolls back over every slide to the first. Default: `infinite` with `autoplay`, else none. |
| `autoplay` | `boolean \| { delay: number; }` | Moves on by itself, every `delay` milliseconds (default 4000, at least 1000). It does not start where the user asked the system to reduce motion; it stops while the pointer is over it, and for good once the focus comes into it, until the user starts it with the autoplay button. |
| `allowMouseDrag` | `boolean` | Slides can be dragged with a mouse too, not only swiped. Default false. |
| `orientation` | `"horizontal" \| "vertical"` | How the slides stand. Default `horizontal`. |
| `autoSize` | `boolean` | Each slide as wide as its content, not a share of the width. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 0. |
| `items` (required) | `readonly Item[]` | The slides' data: one slide for each. |
| `indicators` | `boolean` | The indicators under the slides. Default true. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### CarouselRoot

Holds the state. Renders a `<div>`: put the item group and the control inside.

React:

| Prop | Type | Description |
|---|---|---|
| `onPageChange` | `(page: number) => void` | Called with the page that shows, from 0. |
| `count` (required) | `number` | How many slides there are. Draw an item for each. At most 500. |
| `slidesPerPage` | `number` | How many slides show at a time. Default 1. |
| `slidesPerMove` | `number \| "auto"` | How many slides one step moves: a number, or `auto` for as many as show. Default `auto`. |
| `spacing` | `string \| number` | The space between two slides: pixels, or a length such as `1rem`. Default 0. |
| `padding` | `string \| number` | Room at each end, where the next and the slide before peek in: pixels, or a length. |
| `loop` | `boolean \| "rewind" \| "infinite"` | Past the last page to the first, and back. `infinite` goes on as if the slides went round: after the last comes the first, from the same side. `rewind` (or `true`) scrolls back over every slide to the first. Default: `infinite` with `autoplay`, else none. |
| `autoplay` | `boolean \| { delay: number; }` | Moves on by itself, every `delay` milliseconds (default 4000, at least 1000). It does not start where the user asked the system to reduce motion; it stops while the pointer is over it, and for good once the focus comes into it, until the user starts it with the autoplay button. |
| `allowMouseDrag` | `boolean` | Slides can be dragged with a mouse too, not only swiped. Default false. |
| `orientation` | `"horizontal" \| "vertical"` | How the slides stand. Default `horizontal`. |
| `autoSize` | `boolean` | Each slide as wide as its content, not a share of the width. |
| `page` | `number` | The page that shows, from 0. Set it together with the change handler to control it. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 0. |
| `id` | `string` | Id of the carousel. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `api` | `UseCarouselReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `number` | The page that shows, for `v-model`, from 0. |
| `onUpdate:modelValue` | `(page: number) => void` | Called with the page that shows, from 0. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `id` | `string` | Id of the carousel. |
| `count` (required) | `number` | How many slides there are. Draw an item for each. At most 500. |
| `slidesPerPage` | `number` | How many slides show at a time. Default 1. |
| `slidesPerMove` | `number \| "auto"` | How many slides one step moves: a number, or `auto` for as many as show. Default `auto`. |
| `spacing` | `string \| number` | The space between two slides: pixels, or a length such as `1rem`. Default 0. |
| `padding` | `string \| number` | Room at each end, where the next and the slide before peek in: pixels, or a length. |
| `loop` | `boolean \| "rewind" \| "infinite"` | Past the last page to the first, and back. `infinite` goes on as if the slides went round: after the last comes the first, from the same side. `rewind` (or `true`) scrolls back over every slide to the first. Default: `infinite` with `autoplay`, else none. |
| `autoplay` | `boolean \| { delay: number; }` | Moves on by itself, every `delay` milliseconds (default 4000, at least 1000). It does not start where the user asked the system to reduce motion; it stops while the pointer is over it, and for good once the focus comes into it, until the user starts it with the autoplay button. |
| `allowMouseDrag` | `boolean` | Slides can be dragged with a mouse too, not only swiped. Default false. |
| `orientation` | `"horizontal" \| "vertical"` | How the slides stand. Default `horizontal`. |
| `autoSize` | `boolean` | Each slide as wide as its content, not a share of the width. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 0. |
| `api` | `UseCarouselReturn \| CarouselApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### CarouselItemGroup

React:

The slides' scrolling row: put a `CarouselItem` for each slide inside.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselItem

React:

One slide: a group named "3 of 10".

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which slide, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselItemClone

React:

With `loop="infinite"`: a copy of a slide after the last one. Draw one for each of `clones`.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which slide it copies, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselControl

React:

Around the buttons and the indicators.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselPrevTrigger

React:

Goes to the previous page; named from the texts. Empty, the kit draws an arrow.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselNextTrigger

React:

Goes to the next page; named from the texts. Empty, the kit draws an arrow.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselIndicatorGroup

React:

Around the indicators; without children, one for each page.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselIndicator

React:

Goes to a page; `aria-current` on the page that shows. Give it a picture for thumbnails.

| Prop | Type | Description |
|---|---|---|
| `page` (required) | `number` | Which page, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselAutoplayTrigger

React:

Starts and stops autoplay; named from the texts. Hidden without `autoplay`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CarouselProgressText

React:

"3 / 10".

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useCarousel

React:

The carousel without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `page` (required) | `number` | The page that shows, from 0. |
| `pageCount` (required) | `number` | How many pages there are. |
| `playing` (required) | `boolean` | Whether it moves on by itself now. |
| `autoplay` (required) | `boolean` | Whether the app asked for autoplay: then draw the autoplay button. |
| `canScrollNext` (required) | `boolean` | Whether there is a next page: always with a loop. |
| `canScrollPrev` (required) | `boolean` | Whether there is a page before: always with a loop. |
| `progressText` (required) | `string` | "3 / 10", in the words of the texts. |
| `scrollTo` (required) | `(page: number) => void` | Goes to a page, from 0. |
| `scrollToIndex` (required) | `(index: number) => void` | Goes to the page with this slide on it. |
| `scrollNext` (required) | `() => void` | Goes to the next page, as the next arrow does. |
| `scrollPrev` (required) | `() => void` | Goes to the page before, as the previous arrow does. |
| `play` (required) | `() => void` | Starts autoplay, as the autoplay button does. |
| `pause` (required) | `() => void` | Stops autoplay until `play()`, as the autoplay button does. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the buttons and the indicators. |
| `getItemGroupProps` (required) | `() => HTMLAttributes<HTMLElement>` | The slides' scrolling row. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | One slide, from 0. |
| `getPrevTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your prev-trigger element. |
| `getNextTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your next-trigger element. |
| `getIndicatorGroupProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your indicator-group element. |
| `getIndicatorProps` (required) | `(page: number) => HTMLAttributes<HTMLElement>` | The button that goes to a page, from 0. |
| `getAutoplayTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Starts and stops autoplay; draw it whenever `autoplay` is on. |
| `getProgressTextProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your progress-text element. |
| `clones` (required) | `number[]` | With `loop="infinite"`: the slides to copy after the last one, in order. Draw a clone of each. |
| `getCloneProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | A copy of a slide, after the last one: not read by screen readers, never focused. |

Vue:

The carousel without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `page` (required) | `number` | The page that shows, from 0. |
| `pageCount` (required) | `number` | How many pages there are. |
| `playing` (required) | `boolean` | Whether it moves on by itself now. |
| `autoplay` (required) | `boolean` | Whether the app asked for autoplay: then draw the autoplay button. |
| `canScrollNext` (required) | `boolean` | Whether there is a next page: always with a loop. |
| `canScrollPrev` (required) | `boolean` | Whether there is a page before: always with a loop. |
| `progressText` (required) | `string` | "3 / 10", in the words of the texts. |
| `scrollTo` (required) | `(page: number) => void` | Goes to a page, from 0. |
| `scrollToIndex` (required) | `(index: number) => void` | Goes to the page with this slide on it. |
| `scrollNext` (required) | `() => void` | Goes to the next page, as the next arrow does. |
| `scrollPrev` (required) | `() => void` | Goes to the page before, as the previous arrow does. |
| `play` (required) | `() => void` | Starts autoplay, as the autoplay button does. |
| `pause` (required) | `() => void` | Stops autoplay until `play()`, as the autoplay button does. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the buttons and the indicators. |
| `getItemGroupProps` (required) | `() => HTMLAttributes` | The slides' scrolling row. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes` | One slide, from 0. |
| `getPrevTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your prev-trigger element. |
| `getNextTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your next-trigger element. |
| `getIndicatorGroupProps` (required) | `() => HTMLAttributes` | Attributes for your indicator-group element. |
| `getIndicatorProps` (required) | `(page: number) => HTMLAttributes` | The button that goes to a page, from 0. |
| `getAutoplayTriggerProps` (required) | `() => HTMLAttributes` | Starts and stops autoplay; draw it whenever `autoplay` is on. |
| `getProgressTextProps` (required) | `() => HTMLAttributes` | Attributes for your progress-text element. |
| `clones` (required) | `number[]` | With `loop="infinite"`: the slides to copy after the last one, in order. Draw a clone of each. |
| `getCloneProps` (required) | `(index: number) => HTMLAttributes` | A copy of a slide, after the last one: not read by screen readers, never focused. |
