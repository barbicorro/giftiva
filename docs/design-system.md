# Design system

Giftiva looks like wrapping paper and each person has their own color. It is designed for phones first and has only a light theme.

## Tokens

Use the tokens from `src/shared/styles/tokens.css` instead of hex colors.

| Group | Tokens | Use |
| --- | --- | --- |
| Text and lines | `ink`, `ink-soft`, `line` | Text, secondary text and borders |
| Danger | `danger`, `danger-soft` | Errors and delete actions |
| Person | `paper`, `paper-dark`, `paper-soft`, `ribbon` | Color of the list on screen |
| Radius | `rounded-control`, `rounded-card`, `rounded-panel` | Controls, cards and panels |
| Font | `font-sans`, `font-display` | Text and titles |
| Size | `text-title`, `text-heading` | Section and sheet titles |

`themeStyle(theme)` from `@/shared/theme/theme` sets the person tokens. Without a person, the defaults come from `:root` in `globals.css`.

## Components

They are in `src/shared/ui/`, grouped by use.

| Folder | What it has |
| --- | --- |
| `actions/` | Buttons and links that look like buttons |
| `forms/` | Fields, selects, pickers and the form error |
| `overlays/` | What opens over the page |
| `layout/` | Titles, sections and full-page notices |
| `display/` | Photos, icons, chips and tags |
| `artwork/` | Wrapping paper drawings |

| Component | Use |
| --- | --- |
| `PageTitle` | Title of the page, once per page |
| `Button` | Action on this page |
| `ButtonLink` | Link that looks like a button |
| `IconButton` | Button with only an icon. It requires a `label` |
| `SectionHeading` | Section title |
| `Field`, `Input`, `Textarea`, `CountedTextarea` | Form fields |
| `Select` | One option in a form |
| `MultiSelect` | Several options, such as a filter |
| `Chip`, `ChipButton` | A taste, read-only or editable |
| `Tag` | Short read-only fact without a background, such as the category of a gift |
| `Avatar` | Photo or initial of a person |
| `Photo` | Saved image |
| `PhotoPicker`, `IconPicker`, `IconSearch` | Photo and icon inputs |
| `EntityIcon` | Library icon or uploaded icon |
| `Sheet` | Panel with a form. `removal` adds the delete button |
| `Dialog` | Small box in the middle of the screen |
| `StatusScreen` | Page that only shows a notice, such as an error |
| `ConfirmDialog` | Question before an action that cannot be undone |
| `DeleteButton` | Delete action that opens a `ConfirmDialog` |
| `Menu` | Button that opens a short list of links and actions |
| `InfoBlock` | One topic inside a panel |
| `SettingsRow` | Settings section with its title at the side |
| `SearchInput` | Search field |
| `FormError` | Error message |
| `EmptyState` | Empty list |
| `PaperBanner` | Header with the paper of a person, its ribbon and its bow |
| `ToggleChevron` | Arrow of something that opens and closes |
| `Bow`, `WrappingPaper`, `GiftIcon` | Wrapping paper artwork |

## Button variants

| Variant | Use |
| --- | --- |
| `primary` | Main action, in the color of the person |
| `secondary` | Alternative to the main action |
| `inverse` | Action on a colored background |
| `ghost` | Minor action, such as cancel or edit |
| `danger` | Confirmed delete inside a `ConfirmDialog` |
| `danger-ghost` | Button that opens the delete question |

The default size is `md`. Use `lg` for the main action of a form.

## Page layout

Use the `page-width` class for the content of every page so it lines up with the top bar. The navigation is in `src/app/_shell/`. It is a top bar on computers and a top bar plus a bottom bar on phones.

The navigation uses the color of the person who is signed in. On a profile the whole app changes to the color of the owner.

Use `PaperBanner` once per page at most because several patterns together are hard to read. Everything else sits directly on white. Photos and gifts bring the color.

## Rules

- Touch controls are at least 44 px high.
- Fields use text of at least 16 px because iPhones zoom in on smaller text.
- Every icon button has an accessible name.
- Interface text is in Rioplatense Spanish.
- Do not put a background or a box behind a group of content. Use space or a thin line to separate it.
- A filter only filters. Creating and editing go in a form or in the settings.
- Modules never define their own button or field styles.
