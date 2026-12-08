# Responsive Inter-Friend Birthday Surprise ❤️

A responsive birthday microsite made with only HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and birthday screens
- `style.css` — responsive red birthday UI, layout and animations
- `script.js` — PIN, balloons, scratch card, gift, voice recorder, candle and replay interactions

## Run
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or run it using the Live Server extension.
4. Resize the browser or open it on a phone to test the responsive layout.

## Personalize
At the top of `script.js`, change:
```js
const FRIEND_NAME = "Your Friend";
const SECRET_PIN = "2007";
```
Edit the letter text in `index.html` to include real memories and inside jokes from your intermediate days.

## Voice recording
The browser asks for microphone permission. Voice recording works on `localhost` (for example, VS Code Live Server) or an HTTPS website in supported browsers. It stays in the current browser session and is not uploaded to a server.

## Notes
- No background music is included.
- This is a front-end-only project. The PIN is a fun surprise gate, not secure authentication.
- External Google Fonts need an internet connection; fallback fonts are included.
