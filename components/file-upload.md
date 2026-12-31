# FileUpload

Take files: dropped on a zone, or picked with the browser's file picker.

React:

```tsx
import { FileUpload } from '@shapeon/react/file-upload'
import { useState } from 'react'

export function Documents() {
  const [files, setFiles] = useState<File[]>([])
  return (
    <div>
      <FileUpload
        label="Documents"
        name="documents"
        accept={['.pdf', '.txt', '.docx']}
        maxFiles={3}
        maxFileSize={5_000_000}
        value={files}
        onValueChange={setFiles}
      />
      <output>value: {JSON.stringify(files.map((file) => file.name))}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { FileUpload } from '@shapeon/vue/file-upload'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <div>
    <FileUpload
      v-model="files"
      label="Documents"
      name="documents"
      :accept="['.pdf', '.txt', '.docx']"
      :max-files="3"
      :max-file-size="5_000_000"
    />
    <output>value: {{ JSON.stringify(files.map((file) => file.name)) }}</output>
  </div>
</template>
```

## When to use

Use `FileUpload` for documents and pictures that a form sends: a passport scan, an invoice, photos of a product. It only takes the files; sending them to a server is up to your form or your code.

## Examples

### Try the options

Choose which files it takes, how many and how big, and the state, and copy the code: only what differs from the defaults is written.

### The value

The value is the list of taken files (`File[]`). The change handler gets, as its second argument, `rejected`: the files that were not taken, each with its reasons.

```tsx [React]
onValueChange={(files, { rejected }) => {
  setFiles(files)
  for (const { file, problems } of rejected) console.log(file.name, problems)
}}
```

```vue [Vue]
<script setup lang="ts">
import type { FileRejection } from '@shapeon/vue/file-upload'

function report(_files: File[], { rejected }: { rejected: FileRejection[] }) {
  for (const { file, problems } of rejected) console.log(file.name, problems)
}
</script>

<template>
  <FileUpload v-model="files" @update:model-value="report" />
</template>
```

### Limits

| Option | Takes |
|---|---|
| `accept` | Kinds of file: a MIME type (`image/*`, `application/pdf`) or an extension (`.pdf`), one or a list. The picker shows only them. |
| `maxFiles` | How many files, default 1. With more than one, several can be picked at once. |
| `maxFileSize`, `minFileSize` | The size of each file, in bytes. |

A file outside the limits is not taken, and the others are. The simple form lists each refused file with its reason, such as `big.png: Larger than 5 MB.` The reasons are:

| Problem | Text |
|---|---|
| `FILE_INVALID_TYPE` | This kind of file is not taken. |
| `FILE_TOO_LARGE` | Larger than 5 MB. |
| `FILE_TOO_SMALL` | Smaller than 1 kB. |
| `TOO_MANY_FILES` | Only one file. / No more than 3 files. |
| `FILE_EXISTS` | Already added. |

In Uzbek or Russian, or in your own words, give them once with [`ShapeonProvider`](https://shapeon.onlibs.dev/guide/texts). To show the reasons your own way, read `rejected` from the change handler or the hook.

### Your own list

With the parts, the list of files is yours: here, photos with a picture of each. The picture's address is freed when the file is removed, or when the element goes.

React:

```tsx
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDeleteTrigger,
  FileUploadItemGroup,
  FileUploadItemName,
  FileUploadItemPreviewImage,
  FileUploadLabel,
  FileUploadRejected,
  FileUploadRoot,
  FileUploadTrigger,
} from '@shapeon/react/file-upload'
import { useState } from 'react'

const keyOf = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

export function Photos() {
  const [photos, setPhotos] = useState<File[]>([])
  return (
    <FileUploadRoot
      name="photos"
      accept="image/*"
      maxFiles={4}
      value={photos}
      onValueChange={setPhotos}
    >
      <FileUploadLabel>Photos</FileUploadLabel>
      <FileUploadDropzone>
        Drop photos here, or <FileUploadTrigger>choose them</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadItemGroup className="photos">
        {photos.map((photo) => (
          <FileUploadItem key={keyOf(photo)} file={photo}>
            <FileUploadItemPreviewImage />
            <FileUploadItemName />
            <FileUploadItemDeleteTrigger>Remove</FileUploadItemDeleteTrigger>
          </FileUploadItem>
        ))}
      </FileUploadItemGroup>
      <FileUploadRejected />
    </FileUploadRoot>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDeleteTrigger,
  FileUploadItemGroup,
  FileUploadItemName,
  FileUploadItemPreviewImage,
  FileUploadLabel,
  FileUploadRejected,
  FileUploadRoot,
  FileUploadTrigger,
} from '@shapeon/vue/file-upload'
import { ref } from 'vue'

const photos = ref<File[]>([])
const keyOf = (file: File) => `${file.name}:${file.size}:${file.lastModified}`
</script>

<template>
  <FileUploadRoot v-model="photos" name="photos" accept="image/*" :max-files="4">
    <FileUploadLabel>Photos</FileUploadLabel>
    <FileUploadDropzone>
      Drop photos here, or <FileUploadTrigger>choose them</FileUploadTrigger>
    </FileUploadDropzone>
    <FileUploadItemGroup class="photos">
      <FileUploadItem v-for="photo in photos" :key="keyOf(photo)" :file="photo">
        <FileUploadItemPreviewImage />
        <FileUploadItemName />
        <FileUploadItemDeleteTrigger>Remove</FileUploadItemDeleteTrigger>
      </FileUploadItem>
    </FileUploadItemGroup>
    <FileUploadRejected />
  </FileUploadRoot>
</template>
```

`FileUploadItemGroup` without children shows each file with its name, its size and a button to remove it.

### In a form

Give `name`, and the form sends the files through a hidden `<input type="file">`, as a plain form or `FormData` sends any file input. `required` is the browser's own: the form stops until a file is taken. `form` connects it to a form elsewhere on the page. A form reset returns to `defaultValue`, or to the first value of a controlled upload. If your change handler refuses a change, the input keeps the files of the value, not the ones just picked, so the form never sends others. Inside a `Field`, leave out `label`: a click on the field's label opens the picker.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves to the Choose button, then to each Remove button. |
| Enter, Space | On the Choose button, opens the browser's file picker. |

The drop zone takes drops and mouse clicks, but is not a button itself: the Choose button inside it is the way for the keyboard and for screen readers, since a button inside a button is announced badly. Each Remove button is named with its file (`Remove photo.png`). The list of refused files is a live region: screen readers hear the reasons after each pick, also for the same file twice. A file dropped on the list of files, or anywhere else in the component, is taken as on the zone; one dropped outside the component does not make the browser open it.

## Styling

| Part | Element | States |
|---|---|---|
| `file-upload-root` | `<div>` | `data-dragging`, `data-disabled`, `data-readonly` |
| `file-upload-label` | `<label>` | `data-disabled`, `data-invalid`, `data-required` |
| `file-upload-dropzone` | `<div>` | `data-dragging`, `data-disabled`, `data-readonly`, `data-invalid` |
| `file-upload-trigger` | `<button>` | `data-disabled`, `data-readonly`, `data-invalid` |
| `file-upload-hidden-input` | `<input type="file">`, hidden | |
| `file-upload-item-group` | `<ul>` | `data-disabled` |
| `file-upload-item` | `<li>` | `data-disabled` |
| `file-upload-item-name`, `file-upload-item-size-text` | `<span>` | `data-disabled` |
| `file-upload-item-preview-image` | `<img>`, named with the file's name | `data-disabled` |
| `file-upload-item-delete-trigger` | `<button>` | `data-disabled`, `data-readonly` |
| `file-upload-clear-trigger` | `<button>` | `data-disabled`, `data-readonly`; `hidden` while there are no files |
| `file-upload-rejected` | `<div role="status">`, with a `<ul>` of the reasons | |

## API

### FileUpload

React:

A whole file upload in one element: a label, the drop zone with a button, the taken files and the reasons for the others. ARIA attributes go to the drop zone.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(files: File[], details: { rejected: FileRejection[]; }) => void` | Called with the files that are taken, and those that were not, with the reasons. |
| `value` | `readonly File[]` | The files that are taken. Set it together with the change handler to control it. |
| `defaultValue` | `readonly File[]` | Taken at first, when `value` is not set. A form reset returns to it. |
| `accept` | `string \| readonly string[]` | The kinds of file to take, as for `<input accept>`: `image/*`, `.pdf`, or a list of them. |
| `maxFiles` | `number` | How many files at most. Default 1; more than 1 lets the user pick several at once. |
| `maxFileSize` | `number` | The largest file, in bytes. |
| `minFileSize` | `number` | The smallest file, in bytes. |
| `capture` | `"user" \| "environment"` | On a phone, take a photo with this camera instead of picking a file. |
| `directory` | `boolean` | Pick a whole folder. |
| `allowDrop` | `boolean` | Whether files can be dropped on the drop zone. Default true. |
| `locale` | `string` | The language of the file sizes, as for `Intl.NumberFormat`. Default `en-US`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseFileUploadReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `dropText` | `ReactNode` | The text of the drop zone. Default `Drop a file here, or`. |
| `chooseText` | `ReactNode` | The text of the button that opens the picker. Default `Choose a file` (`Choose files`). |

Vue:

Not in Vue.

### FileUploadRoot

React:

Holds the state. Renders a `<div>`, with the hidden file input that the form reads.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(files: File[], details: { rejected: FileRejection[]; }) => void` | Called with the files that are taken, and those that were not, with the reasons. |
| `value` | `readonly File[]` | The files that are taken. Set it together with the change handler to control it. |
| `defaultValue` | `readonly File[]` | Taken at first, when `value` is not set. A form reset returns to it. |
| `accept` | `string \| readonly string[]` | The kinds of file to take, as for `<input accept>`: `image/*`, `.pdf`, or a list of them. |
| `maxFiles` | `number` | How many files at most. Default 1; more than 1 lets the user pick several at once. |
| `maxFileSize` | `number` | The largest file, in bytes. |
| `minFileSize` | `number` | The smallest file, in bytes. |
| `capture` | `"user" \| "environment"` | On a phone, take a photo with this camera instead of picking a file. |
| `directory` | `boolean` | Pick a whole folder. |
| `allowDrop` | `boolean` | Whether files can be dropped on the drop zone. Default true. |
| `locale` | `string` | The language of the file sizes, as for `Intl.NumberFormat`. Default `en-US`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseFileUploadReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadLabel

React:

The label. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadDropzone

React:

The zone to drop files on. A click, Enter or Space opens the file picker.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadTrigger

React:

A button that opens the file picker.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItemGroup

React:

The list of the taken files. Without children it shows each with its name, size and a button.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItem

React:

One taken file.

| Prop | Type | Description |
|---|---|---|
| `file` (required) | `File` | The file that this element shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItemName

React:

The name of the file.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItemSizeText

React:

The size of the file: `1.5 MB`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItemPreviewImage

React:

A picture of an image file. Its address is freed when the file or the element goes.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadItemDeleteTrigger

React:

A button that takes the file out. Named for screen readers with the file's name.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadClearTrigger

React:

A button that takes every file out.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FileUploadRejected

React:

The files of the last pick that were not taken, each with the reason. The element stays, empty, so that screen readers hear each new list.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useFileUpload

React:

The file upload without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `files` (required) | `File[]` | The files that are taken. |
| `rejected` (required) | `FileRejection[]` | The files that were not taken in the last pick, with the reasons. |
| `dragging` (required) | `boolean` | Whether files are being dragged over the drop zone. |
| `full` (required) | `boolean` | Whether no more files can be added. |
| `openFilePicker` (required) | `() => void` | Opens the browser's file picker. |
| `remove` (required) | `(file: File) => void` | Takes a file out: the change handler is called. |
| `setFiles` (required) | `(files: readonly File[]) => void` | Sets the files: the change handler is called. |
| `clear` (required) | `() => void` | Takes every file out. |
| `sizeText` (required) | `(file: File) => string` | The size of a file as text: `1.5 MB`. |
| `rejectionText` (required) | `(rejection: FileRejection) => string` | Why a file was not taken, as text. |
| `createFileUrl` (required) | `(file: File, done: (url: string) => void) => () => void` | An address that shows the file in an `<img>`, for a preview. Call the returned function when the preview goes: the address takes memory until then. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getDropzoneProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your dropzone element. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | The hidden file input that holds the files for the form. Render it inside the root. |
| `getItemGroupProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your item-group element. |
| `getItemProps` (required) | `(file: File) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getItemNameProps` (required) | `(file: File) => HTMLAttributes<HTMLElement>` | Attributes for your item-name element. |
| `getItemSizeTextProps` (required) | `(file: File) => HTMLAttributes<HTMLElement>` | Attributes for your item-size-text element. |
| `getItemPreviewProps` (required) | `(file: File) => HTMLAttributes<HTMLElement>` | Attributes for your item-preview element. |
| `getItemPreviewImageProps` (required) | `(file: File, url: string) => HTMLAttributes<HTMLElement>` | Attributes for your item-preview-image element. |
| `getItemDeleteTriggerProps` (required) | `(file: File) => HTMLAttributes<HTMLElement>` | Attributes for your item-delete-trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your clear-trigger element. |

Vue:

The file upload without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `files` (required) | `File[]` | The files that are taken. |
| `rejected` (required) | `FileRejection[]` | The files that were not taken in the last pick, with the reasons. |
| `dragging` (required) | `boolean` | Whether files are being dragged over the drop zone. |
| `full` (required) | `boolean` | Whether no more files can be added. |
| `openFilePicker` (required) | `() => void` | Opens the browser's file picker. |
| `remove` (required) | `(file: File) => void` | Takes a file out: the change handler is called. |
| `setFiles` (required) | `(files: readonly File[]) => void` | Sets the files: the change handler is called. |
| `clear` (required) | `() => void` | Takes every file out. |
| `sizeText` (required) | `(file: File) => string` | The size of a file as text: `1.5 MB`. |
| `rejectionText` (required) | `(rejection: FileRejection) => string` | Why a file was not taken, as text. |
| `createFileUrl` (required) | `(file: File, done: (url: string) => void) => () => void` | An address that shows the file in an `<img>`, for a preview. Call the returned function when the preview goes: the address takes memory until then. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getDropzoneProps` (required) | `() => HTMLAttributes` | Attributes for your dropzone element. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes` | The hidden file input that holds the files for the form. Render it inside the root. |
| `getItemGroupProps` (required) | `() => HTMLAttributes` | Attributes for your item-group element. |
| `getItemProps` (required) | `(file: File) => HTMLAttributes` | Attributes for your item element. |
| `getItemNameProps` (required) | `(file: File) => HTMLAttributes` | Attributes for your item-name element. |
| `getItemSizeTextProps` (required) | `(file: File) => HTMLAttributes` | Attributes for your item-size-text element. |
| `getItemPreviewProps` (required) | `(file: File) => HTMLAttributes` | Attributes for your item-preview element. |
| `getItemPreviewImageProps` (required) | `(file: File, url: string) => HTMLAttributes` | Attributes for your item-preview-image element. |
| `getItemDeleteTriggerProps` (required) | `(file: File) => HTMLAttributes` | Attributes for your item-delete-trigger element. |
| `getClearTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your clear-trigger element. |
