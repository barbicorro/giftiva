# Tech debt

These are the known problems that nobody has fixed yet. They come from the review of 2026-12-23, and none of them is critical. Delete an entry in the same commit that fixes it.

| Problem | Area | Priority | Fix it when |
| --- | --- | --- | --- |
| [Surprise photo visible during the upload](#surprise-photo-visible-during-the-upload) | Security | Medium | Surprises must hold against an owner with technical knowledge |
| [Database rows have no generated types](#database-rows-have-no-generated-types) | Quality | Medium | Before the next change to several tables |
| [Lists download full-size photos](#lists-download-full-size-photos) | Performance | Medium | The first load feels slow |
| [Back during a save hides the error](#back-during-a-save-hides-the-error) | Bug | Low | Someone loses what they typed |
| [Search renders the whole list on each key](#search-renders-the-whole-list-on-each-key) | Performance | Low | Typing feels slow in a long list |
| [Two featured gifts at once can pass the limit](#two-featured-gifts-at-once-can-pass-the-limit) | Bug | Low | It happens to someone |
| [A claim can survive the end of a friendship](#a-claim-can-survive-the-end-of-a-friendship) | Bug | Low | It happens to someone |
| [Leaving an event can be undone by its owner](#leaving-an-event-can-be-undone-by-its-owner) | Bug | Low | The event form changes |
| [Gift photos can point to another folder](#gift-photos-can-point-to-another-folder) | Security | Low | The storage policies change |
| [Sign-up tells if an email has an account](#sign-up-tells-if-an-email-has-an-account) | Security | Low | The app is open to people you do not know |
| [Components and hooks have no tests](#components-and-hooks-have-no-tests) | Tests | Low | The sheets or the browser history change |
| [Deployment guide uses npx once](#deployment-guide-uses-npx-once) | Docs | Low | Any time |

## Security

### Surprise photo visible during the upload

The app uploads a photo first and saves its gift after. The storage policy shows an unused photo to everyone who can see that list, because Storage deletes only what a person can read. The owner of the list can therefore list and download the photo of a surprise through the Storage API until the gift is saved. If the save stops halfway, the photo stays visible.

The gap normally lasts a moment, and the owner must look for it with their own token.

**Fix:** show an unused photo only to whoever uploaded it, in the policy `ver imagenes de amigos`. The cost is that an owner who deletes a gift added by a friend leaves its photo behind, so it also needs a cleanup of unused photos.

### Gift photos can point to another folder

`events.photo_path` must be in the folder of its owner, but `gifts.photo_path` has no such check. Someone who knows the path of a photo can put it on their own gift and keep access after the original is hidden.

**Fix:** add the same check to `gifts`. Look at the existing rows first, because a row that breaks the check can no longer be edited.

### Sign-up tells if an email has an account

The form answers "Ya hay una cuenta con ese email.", so anyone can test an email. The clear message helps people who forgot that they have an account.

**Fix:** use one neutral message for every failed sign-up.

## Bugs

### Back during a save hides the error

A sheet blocks Escape and its buttons while it saves, but the back button still closes it. If the save then fails, there is no message and the text is lost. The code is in `use-sheet-param.ts`.

**Fix:** keep the sheet mounted until its save ends.

### Two featured gifts at once can pass the limit

`feature_gift()` counts the featured gifts and then changes one. Two calls at the same moment can both count 5 and leave 7. The list shows only 6, so the oldest one disappears from it. This was found by reading the code and nobody has reproduced it.

**Fix:** take an advisory lock for the owner at the start of the function.

### A claim can survive the end of a friendship

A trigger releases the claims of a former friend. It does not see a claim that is saved at the same moment, so that claim would stay. This was found by reading the code and nobody has reproduced it.

**Fix:** lock the friendship row while a claim is saved.

### Leaving an event can be undone by its owner

The event form sends the whole list of guests. If a guest leaves while the owner has the form open, saving probably adds them back. Nobody has reproduced it.

**Fix:** send only the guests that the owner added or removed.

## Performance

### Lists download full-size photos

Photos are up to 1280 px and avatars are 512 px, and the cards and small avatars use those same files. The browser keeps them for a year, so only the first view is slow.

**Fix:** save a second file of about 480 px at upload and use it everywhere except in the full photo. Copies, deletes and the storage policies must then handle two files.

### Search renders the whole list on each key

`useGiftFilter` keeps the text in `GiftsView`, so each key renders every loaded gift. The delay before the search saves requests but not renders. Nobody has measured it.

**Fix:** keep the text inside the search field and pass up only the final value.

## Quality

### Database rows have no generated types

The Supabase client has no types for the tables, and each `*.model.ts` writes its row type and its columns by hand. A wrong column name compiles and fails only when the app runs.

**Fix:** generate the types with the Supabase CLI and use `SupabaseClient<Database>`. Check first that the calculated columns `is_claimed` and `claimed_by` are in the result.

### Components and hooks have no tests

The tests cover the rules, the repositories and the migrations. The sheets, the menus and the browser history are checked only by hand.

**Fix:** add browser tests for the main paths, which are to add, copy and claim a gift.

### Deployment guide uses npx once

The last command in the section "Deploy to Vercel" of `docs/deployment.md` starts with `npx`. The project uses only pnpm.

**Fix:** start it with `pnpm dlx`, like the lines above it.
