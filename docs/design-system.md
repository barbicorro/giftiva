# Design system

Regaloteca looks like wrapping paper and each person has their own color. It is designed for phones first and has only a light theme.

## Tokens

Use the tokens from `src/shared/styles/tokens.css` instead of hex colors.

| Group | Tokens | Use |
| --- | --- | --- |
| Text and lines | `ink`, `ink-soft`, `ink-faint`, `line` | Text, secondary text, small facts and borders |
| Danger | `danger` | Errors and delete actions |
| Person | `paper`, `paper-dark`, `paper-soft`, `ribbon` | Color of the list on screen |
| Radius | `rounded-control`, `rounded-card`, `rounded-panel` | Controls, cards and panels |
| Font | `font-sans`, `font-display`, `font-logo` | Text, titles and the name in the logo |

Sizes and spaces use the scale of Tailwind, such as `text-2xl` or `gap-10`. Add a token only for what Tailwind does not have, like the colors of the app. A size that changes on a computer goes in the shared component, so it is written once. `Page`, `Section` and `Stack` already leave the space around titles and between sections.

`themeStyle(theme)` from `@/shared/theme/theme` sets the person tokens. Without a person, the defaults come from `:root` in `globals.css`.

## Brand

The name, the description and the color of the app are in `src/shared/brand.ts`. Import them instead of writing them again. Only `public/sw.js` repeats them, because it cannot import anything.

The symbol is a wrapped gift seen from above. `Logo` and `AppIcon` share the same drawing, and the shortcuts of the installed app use its bow.

![The brand on the login, the home page, the app icons and the shortcuts](images/brand.png)

## Components

The library is in `src/shared/ui/`, grouped by use. Every component file ends in `.component.tsx`. Look here before you write a new one, and add to the library anything that knows nothing about gifts or people and is used in more than one place.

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
| `Title` | Every title in the app. `title` is for a page, a section or a sheet, and `subtitle` is for a card, a row or a block. `as` sets the level of the heading and does not change how it looks |
| `Page` | Content of a page, lined up with the top bar and with the same space around it. It takes no classes, because it is the same everywhere |
| `WithAside` | Content with a column at its side on a computer. On a phone the side goes first |
| `Section` | Part of a page with its title and one action at its side |
| `Stack` | Sections one below the other at the same distance. `Page` is already one |
| `Button` | Action on this page. `icon` puts a Lucide icon before the text |
| `ButtonLink` | Link that looks like a button. It also takes `icon` |
| `IconButton` | Button with only an icon. It requires a `label` |
| `Field`, `Input`, `Textarea`, `CountedTextarea` | Form fields |
| `FieldGroup` | Several controls with one name |
| `FormActions` | Cancel and save, with the error above. It ends every form that saves |
| `SwatchOption` | A sample to choose by eye, such as a color or a pattern |
| `Select` | One option in a form |
| `Checkbox` | Yes or no option with a hint |
| `MultiSelect` | Several options, such as a filter |
| `Chip`, `ChipButton` | A taste, read-only or editable |
| `Tag` | Short read-only fact, with a Lucide `icon` or its own `media`. `filled` adds a background for a notice, with at most one on a card |
| `TimeAgo` | How long ago something was added, such as "hace 5 horas" |
| `Avatar` | Photo or initial of a person |
| `Photo` | Saved image, without the white margins that stores add around it |
| `PhotoPicker`, `IconPicker`, `IconSearch` | Photo and icon inputs. `suggestion` offers a photo when there is no saved one |
| `EntityIcon` | Library icon or uploaded icon |
| `Skeleton` | Place of something that is still loading |
| `Tabs` | Switches between two lists of the same thing, such as ideas and past gifts |
| `LoadMore` | Loads the next page near the end of a list |
| `Toast` | Short notice that an action worked. Nobody draws it: `useActionMutation` shows the text of `success`, so every action that changes something needs one |
| `Sheet` | Panel with a form and a strip of the current paper on top. The save button stays at the bottom while the form scrolls. `removal` adds the delete button |
| `Dialog` | Small box in the middle of the screen |
| `RedirectForm` | Form that ends on another page |
| `WrappedCard` | Full page without the menu, such as the login. The card is in the middle and the bow takes the height that is left above it, so the form fits on a phone screen. The logo is the title, so it takes a single `intro` line without bold |
| `StatusScreen` | Page that only shows a notice, such as an error |
| `ConfirmDialog` | Question before an action that cannot be undone |
| `MoreMenu`, `MenuAction`, `MenuLink` | Three dots with the actions of an item, and what goes inside a menu |
| `PanelHeader`, `PanelFooter` | Title with its close button, and the strip that stays at the bottom, for what comes up from the bottom |
| `PhotoBadge`, `PhotoViewer` | Short notice over a photo, and the photo in full screen |
| `GiftBox`, `EmptyBox` | Wrapped box of a gift without a photo, and the drawing of an empty list |
| `ConfirmMenu` | Three dots with one action that opens a `ConfirmDialog` |
| `DeleteButton` | Delete action that opens a `ConfirmDialog` |
| `Menu` | Button that opens a short list of links and actions |
| `DropdownPanel` | The list that `Menu` and the selects open. On a phone it is a sheet from the bottom with a title, and on a computer it sits next to its button. Use it with `useDropdown` |
| `InfoBlock` | One topic inside a panel |
| `SearchInput` | Search field |
| `FormError` | Error message |
| `EmptyState` | Empty list |
| `PaperBanner` | Header with the paper of a person, its ribbon and its bow |
| `ToggleChevron` | Arrow of something that opens and closes |
| `Logo` | The wrapped gift and the name of the app. `tone` says if it is on the paper or on white |
| `AppIcon` | The wrapped gift for the browser tab and the home screen |
| `Bow`, `WrappingPaper` | Wrapping paper artwork |

## Button variants

| Variant | Use |
| --- | --- |
| `primary` | Main action, in the color of the person |
| `secondary` | Alternative to the main action, or a way to see more, such as "Ver todos" |
| `inverse` | Action on a colored background |
| `ghost` | Minor action, such as removing a photo. It has no background and takes the color of the person on hover |
| `danger` | Confirmed delete inside a `ConfirmDialog` |
| `danger-ghost` | Button that opens the delete question |

The default size is `md`. Use `lg` for the main action of a form.

## Page layout

A page in `src/app/(app)/(paginas)/` gets its margins from the layout of that folder. A page with a banner from side to side stays out of it and puts its content inside `Page`. Each part of a page goes inside `Section`. These leave all the space, so the content adds no margin at its start or end. The navigation is in `src/app/_shell/`. It is a top bar on computers and a top bar plus a bottom bar on phones. The button that adds a gift is the circle that rises from the middle of the bottom bar, and in the list of a friend it adds the gift to that list. On a phone, a page that is not in the bottom bar has an arrow to go back in the top bar, because the installed app on an iPhone has no other one.

Do not set `viewportFit: "cover"` or add space at the top. The browser already keeps the page clear of the status bar, and some Android browsers would count that space twice. At the bottom, Chrome moves the page behind the gesture bar after a scroll. A bar fixed there uses `bottom-bar`, and anything else fixed there adds `--gesture-bar`.

In the installed app, Chrome paints the gesture bar with `theme_color` from the manifest and does not follow the page. It is white to match the bottom bar. `background_color` is also white, so the screen that Android shows while the app opens has the whole gift. On the color of the icon only its ribbon would be visible.

The navigation uses the color of the person who is signed in. On a profile the whole app changes to the color of the owner.

Use `PaperBanner` once per page at most because several patterns together are hard to read. Everything else sits directly on white. Photos and gifts bring the color.

## Movement

Pages in the bottom bar fade in. On a phone, any other page comes in from the right and leaves the same way. `AppShell` decides which one it is from the address, so a new page or link needs nothing. The movement is in `src/shared/styles/screens.css`. The two bars stay still, and only their color changes.

The back button of the phone changes the page without movement because React skips it to keep the scroll position.

A sheet comes up from the bottom and goes down when it closes. Close it with `close` from `useModalDialog`, which waits for that. Menus and selects do the same on a phone, so every choice is near the thumb.

A field with `data-autofocus` gets the focus only with a mouse or a trackpad. On a touch screen it would open the keyboard over a sheet that is still coming up. People who ask their phone for less motion get only the fade between pages.

## Paper

Each person chooses a color and a pattern. The colors are in `src/shared/theme/theme.ts` and the patterns are in `src/shared/theme/patterns.ts`. Each color brings a pattern for people who have not chosen one, and none of those is `flores`.

To add a pattern, add it to `PATTERNS` and draw its tile in `src/shared/ui/artwork/paper-tiles.tsx`. The tile must join with itself on its four sides. The database accepts any lowercase name, so a new pattern needs no migration.

## Cards and list

Every post in the feed uses `PostCard`, with a small line for who and when and then a picture, a title and details. A new kind of post only needs its picture, its title and the small line above the title. A gift with a link opens its store in a new tab, and a gift without one is not a link. Tastes and new people open the list of that person. `menu` is for what a person can do without leaving the feed. A gift of someone else uses the same `GiftMenu` as in a list, in the same corner.

`LIST_LAYOUT` sets the columns of every cards view, with one on a phone, two from `sm` and three from `xl`. It does not use `lg` because a tablet on its side is already that wide. The list is the compact view. On a phone it only keeps the photo, category, name, price and who gives it.

`ViewToggle` switches the feed and the gifts between cards and a list. `useViewMode` reads the choice, and a cookie keeps it so the server renders the right view from the start.

## Rules

- The gift is what people look at first. Who added it and when is context, so it stays small.
- The category goes above the name in small text. Price and reason go below the name, and then the date and the author. A short badge on the photo says that someone will give it or that the owner already has it, and the name goes under the date because a long name does not fit on a photo. In the list view both are one tag under the text. The faces on a photo are always who sees the gift. Once someone gives it, the badge takes their place and the text under the date says who sees it.
- The actions of a gift are over its photo, or beside the text in the list view. They are always the three-dot menu. Only the owner can feature a gift, so that action is only in the menu of your own ideas.
- In the cards view, each fact is a row of the grid, so photos, names and prices line up between cards. The name is a `subtitle` and the price is `text-base` in every view. The price also has the color of the paper and some space above, so it does not read as part of the name. A gift without a category or a price says so in the same style as the real one, also in the feed. The price that is hidden because someone else gives the gift leaves its row empty. The feed does the same with its header, picture and text.
- Touch controls are at least 44 px high.
- Fields use text of at least 16 px because iPhones zoom in on smaller text.
- Every icon button has an accessible name.
- Interface text is in Rioplatense Spanish. Say "agregar" and not "anotar", "amigos" and not "gifters", and "eliminar" and not "borrar".
- A title, the text under it or an empty state is one sentence. An empty state says what is missing or the first step, such as "No hay novedades" or "Agregá tu primer regalo", and not what the page is for. A notice confirms in a few words, such as "Regalo eliminado". None of them ends with a period. Never write slogans. An error follows the same rule and joins what happened with what to do, such as "No se pudo guardar, probá de nuevo".
- Do not put a background or a box behind a group of content. Use space or a thin line to separate it.
- A filter only filters. Creating and editing go in a form or in the settings.
- Modules never define their own title, button or field styles.

![Login, sign-up, invitations, empty pages and the question before deleting, on a phone](images/texts-phone.png)
