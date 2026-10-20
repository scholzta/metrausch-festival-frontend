# Translations

The text of the site lives in two files:

- `en.json` — every string on the site, in English.
- `de.json` — the same strings, for German.

Both files have the same shape: a namespace for each part of the site
(`nav`, `home`, `tickets`, `dashboard`, …), and a key inside it.

## Filling in the German file

Every value in `de.json` starts out empty. Fill in the ones you want to
translate; leave the rest empty and the English text is shown in their
place, so nothing ever appears as a blank gap or a bare key.

## How the keys work

**Plain text**

```json
"nav": {
  "lineup": "Lineup"
}
```

Used in the code as `t('nav.lineup')`.

**Words put into the sentence**

Use `{{name}}` for a word that is put in:

```json
"changed": "{{name}} has been changed."
```

Used as `t('dashboard.bands.changed', { name: band.name })`.

**Numbers of things**

German, like English, has two forms for a number: one and many. Write both
forms, with `_one` and `_other` at the end of the key:

```json
"entryCount_one": "{{count}} entry",
"entryCount_other": "{{count}} entries"
```

Used as `t('stages.entryCount', { count: places.length })`.

**Things that come from the database**

Names of bands, activities and wares, ticket kinds, sizes, colours, email
addresses and ticket codes are not in these files. They are written by the
staff and are shown as they are, in whatever language they were typed in.

The _descriptions_ of bands and wares, and the questions and answers of the
FAQ, are different: the staff may write those in more than one language, in
the tools. Those translations are kept in the database, not here, and are
shown when the site is in that language.
