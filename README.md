# Split loaders run a frame after the click

With `codeSplittingOptions` splitting `loader` into its own chunk, `lazyFn` calls the chunk's
`import()` on every navigation. Even when the module is already loaded, that import resolves in a
later task, and after a click Chrome paints the next frame before running it. So every navigation that
waits for a loader renders at least a frame late, though the loader itself is synchronous.

```sh
npm install
npm run build && npm run preview
```

Open http://localhost:3000 in Chrome, click About, then Home, a few times. The line at the top shows
when the loader ran:

```
/about: loader ran 14.5 ms after the click, AFTER the next frame (14.2 ms)
```

Build without splitting loaders to compare:

```sh
SPLIT_LOADER=0 npm run build && npm run preview
```

```
/about: loader ran 0.5 ms after the click, before the next frame
```

`defaultGcTime: 0` makes every visit a new match, so the navigation waits for its loader each time.
