# Avatar

A photo of a person, or their initials.

React:

```tsx
import { Avatar } from '@shapeon/react/avatar'

export function People() {
  return (
    <div className="row">
      <Avatar src="/avatar.svg" name="Nodira Karimova" />
      <Avatar name="Ali oʻgʻli Valiyev" />
      <Avatar src="/missing.png" name="Sardor Rahimov" />
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Avatar } from '@shapeon/vue/avatar'
</script>

<template>
  <div class="row">
    <Avatar src="/avatar.svg" name="Nodira Karimova" />
    <Avatar name="Ali oʻgʻli Valiyev" />
    <Avatar src="/missing.png" name="Sardor Rahimov" />
  </div>
</template>
```

## When to use

Use `Avatar` wherever a person stands for something: an author, a member, a message. Pair it with the name in text where there is room.

## Examples

### Photo and initials

The `<img>` is in the server's HTML, so the photo starts loading before any JavaScript. The initials show only while there is no photo, or when it fails to load. A new `src` starts over.

The initials are the first letter or digit of the first and last word of `name`, in capitals for every language the same way, so the server and the browser write the same: "Ali oʻgʻli Valiyev" is "AV".

### Your own fallback

`fallback` (React) or the `fallback` slot (Vue) replaces the initials, for example with an icon. `imageProps` go to the `<img>`, such as `loading="lazy"`.

## Accessibility

`name` is the name for screen readers. When the name is written next to the avatar, give `alt=""`, so it is not read twice.

## Styling

| Part | Element | States |
|---|---|---|
| `avatar-root` | `<span>` | `data-state="loading"` / `"loaded"` / `"error"` |
| `avatar-image` | `<img>` | `data-state` |
| `avatar-fallback` | `<span>` | `data-state` |

## API

### Avatar

React:

A whole avatar in one element.

| Prop | Type | Description |
|---|---|---|
| `as` | `"span"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |
| `src` | `string` | The address of the picture. Without it, or when it does not load, initials are shown. |
| `name` | `string` | Whose picture it is: the initials, and the name for screen readers. |
| `alt` | `string` | The name for screen readers, if it is another. Empty when the name is written next to it. |
| `fallback` | `ReactNode` | Drawn in the place of the picture. Default: the initials of `name`. |
| `imageProps` | `Omit<ImgHTMLAttributes<HTMLImageElement>, "src" \| "alt">` | Attributes of the `<img>`, such as `loading` or `srcSet`. |

Vue:

Not in Vue.

### AvatarRoot

React:

Holds the state. Renders a `<span>` around the picture or the initials.

| Prop | Type | Description |
|---|---|---|
| `src` | `string` | The address of the picture. Without it, or when it does not load, initials are shown. |
| `name` | `string` | Whose picture it is: the initials, and the name for screen readers. |
| `alt` | `string` | The name for screen readers, if it is another. Empty when the name is written next to it. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AvatarImage

React:

The picture. Not drawn when there is none or it does not load.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AvatarFallback

React:

What is drawn in the place of the picture. Without children it is the initials.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useAvatar

React:

The avatar without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `getImageProps` (required) | `() => ImageProps` | For the `<img>`. Draw it unless the status is `error`. |
| `status` (required) | `AvatarStatus` | Where the image is: `loading`, `loaded` or `error`. |
| `initials` (required) | `string` | The first letters of the first and last word of `name`. |
| `getRootProps` (required) | `() => ImgHTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getFallbackProps` (required) | `() => ImgHTMLAttributes<HTMLElement>` | Attributes for your fallback element. |

Vue:

The avatar without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `status` (required) | `AvatarStatus` | Where the image is: `loading`, `loaded` or `error`. |
| `initials` (required) | `string` | The first letters of the first and last word of `name`. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getFallbackProps` (required) | `() => HTMLAttributes` | Attributes for your fallback element. |
| `getImageProps` (required) | `() => ImgHTMLAttributes` | For the `<img>`. Draw it unless the status is `error`. |
