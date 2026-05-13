# Tesla Screen

A small macOS app that streams your Mac display to any browser on your local
network — including the browser built into a Tesla. The Tesla becomes a second
"monitor" you can park beside your MacBook.

## What you actually get

- **Full display mirror** — duplicates your Mac screen on the Tesla. Useful for
  watching something on a bigger display.
- **Region capture** — streams a rectangle of the Mac's coordinate space. Make
  a new macOS Space, drag a window onto it, then capture that region. The
  Tesla screen now shows just that window, and your laptop screen stays clean.
- Built-in HTTP server. The Tesla connects to `http://<your-mac-ip>:8765/` and
  the page opens the stream full-screen.
- Live QR code in the app window so you can scan it from your phone and paste
  the URL into the Tesla browser.

There is **no virtual display driver** — macOS won't treat the Tesla as an
honest-to-god second monitor with its own desktop. To get the "extended" feel,
use region capture against a separate Space.

## Build & run

Requirements: macOS 13+ and Xcode 15+.

1. Open `TeslaScreen.xcodeproj` in Xcode.
2. Select the **TeslaScreen** scheme and hit Run.
3. The first time you press **Start**, macOS will ask for Screen Recording
   permission. Grant it in **System Settings → Privacy & Security → Screen
   Recording**, then press **Start** again.
4. On the Tesla, open the browser and enter the URL shown in the app (the
   `http://192.168.x.x:8765/` one — not `127.0.0.1`).
5. Tap the streamed image in the Tesla browser to enter fullscreen.

## Settings

- **FPS** — frames per second the Mac will emit (5–30).
- **Max width** — output is downscaled so its longer edge is at most this many
  pixels. Lower is faster and uses less Wi-Fi.
- **Quality** — JPEG quality. 50–70% is usually fine.
- **Port** — local TCP port for the server. Change if 8765 is taken.

## How it works

1. **ScreenCaptureKit** grabs frames from your main display.
2. Frames are optionally cropped to a user-defined region, then re-encoded as
   JPEG via `ImageIO`.
3. A `Network.framework` `NWListener` runs a tiny HTTP server. The `/stream`
   endpoint serves a `multipart/x-mixed-replace` MJPEG stream that any modern
   browser, including the Tesla's, renders natively.
4. `/` serves a small HTML page that displays the stream full-bleed against a
   black background.

Each connected client gets a per-socket sender that always drops back to the
latest frame, so a slow Tesla can't backpressure the publisher.

## Caveats

- Both devices must be on the same Wi-Fi.
- Latency is roughly one frame interval plus Wi-Fi RTT — fine for media,
  diagrams, and code review, not for gaming.
- The Tesla browser has been known to throttle background tabs; keep the tab
  visible.
- Audio is not streamed.
