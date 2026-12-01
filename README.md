# Math Lessons

Connected, interactive lessons that build intuition before notation. For kids and for adults who want a refresher.

## Run it

Open `index.html` in a browser. There is no build step. To try it on a tablet on the same network:

```sh
python3 -m http.server 8000
```

Then visit `http://<your-computer-ip>:8000`.

## Layout

```
index.html            lesson map
shared/lessons.js     lesson list and what each one builds on
shared/style.css      shared look
shared/ui.js          buttons, steppers, feedback and links between lessons
shared/grid.js        tile grid
shared/fractions.js   fraction bars
lessons/<id>/         one folder per lesson
```

## Add a lesson

1. Copy `lessons/multiplication/` to `lessons/<id>/` and rewrite it.
2. Add or update its entry in `shared/lessons.js` and set `ready: true`.
3. Call `lessonNav("<id>")` so the page links to the lessons around it.

## Lesson shape

1. A question that makes you want the idea
2. Something to drag, tap or build
3. Guess first, then check
4. A challenge that points toward the next idea
5. "Go deeper": names and notation for what you already saw
6. Tips for the helper

Keep the main text short enough for a young reader, use large touch targets, and don't rely on color alone to carry meaning.

## Publish with GitHub Pages

Push to GitHub, then under **Settings → Pages**, deploy from the `main` branch, root folder.
