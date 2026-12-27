# Android: the page as an app (WebView, edge to edge)

How DO Monitor wraps a Retro Amp page in a small Android app with no dependencies (Java, minSdk 26, target 35).
Build in GitHub Actions if the sandbox can't reach `dl.google.com`; keep a fixed debug keystore in the repo so
updates install over the old version.

## 1. See-through system bars
The faceplate is drawn under the status bar and the navigation bar, and the page pads itself.

```java
Window w = getWindow();
w.setStatusBarColor(Color.TRANSPARENT);
w.setNavigationBarColor(Color.TRANSPARENT);
if (Build.VERSION.SDK_INT >= 29) { w.setStatusBarContrastEnforced(false); w.setNavigationBarContrastEnforced(false); }
if (Build.VERSION.SDK_INT >= 30) w.setDecorFitsSystemWindows(false);
else w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
```
`styles.xml`: `windowBackground` = plate colour (`#C8C8C4` silver), `statusBarColor` / `navigationBarColor` transparent.
`webView.setBackgroundColor(Color.TRANSPARENT)` and the root `FrameLayout` the same plate colour, so no white flash.

## 2. Bar sizes into CSS
`env(safe-area-inset-*)` is unreliable in a WebView, so the app pushes the sizes in CSS px:

```java
root.setOnApplyWindowInsetsListener((v, insets) -> {
    int t, b;
    if (Build.VERSION.SDK_INT >= 30) {
        android.graphics.Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
        t = i.top; b = i.bottom;
    } else { t = insets.getSystemWindowInsetTop(); b = insets.getSystemWindowInsetBottom(); }
    float d = getResources().getDisplayMetrics().density;
    insetTop = Math.round(t / d); insetBottom = Math.round(b / d);
    pushInsets(); return insets;
});
// call pushInsets() again in WebViewClient.onPageFinished
private void pushInsets() {
    webView.evaluateJavascript("document.documentElement.style.setProperty('--inset-top','" + insetTop
        + "px');document.documentElement.style.setProperty('--inset-bottom','" + insetBottom + "px')", null);
}
```
The CSS already uses them: `.plate{padding:calc(var(--inset-top,0px) + 10px) 10px calc(var(--inset-bottom,0px) + 16px)}`
and the screws move down with `--inset-top`. In a normal browser both are 0.

## 3. Bar icon colour follows the finish
Dark icons on silver, light icons on black. `RA.finish()` calls `window.DOBridge.setLightBars(isSilver)`.

```java
@JavascriptInterface public void setLightBars(final boolean light) { main.post(() -> MainActivity.this.setLightBars(light)); }
private void setLightBars(boolean light) {
    View decor = getWindow().getDecorView();
    if (Build.VERSION.SDK_INT >= 30) {
        WindowInsetsController c = decor.getWindowInsetsController();
        int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
        if (c != null) c.setSystemBarsAppearance(light ? mask : 0, mask);
    } else {
        int f = decor.getSystemUiVisibility(), bits = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        decor.setSystemUiVisibility(light ? (f | bits) : (f & ~bits));
    }
}
```

## 4. Network through a narrow bridge
Many APIs don't allow browser cross-origin calls, and a page on `file://` can't call them. The app makes the request:

- `Bridge.request(id, url, token)` on a thread pool; answer with `window.__doCb(id, status, body)` via `evaluateJavascript` (quote with `JSONObject.quote`).
- **HTTPS + GET only**, host on an allow-list, no redirects, timeouts 15 s / 25 s.
- Send `Authorization: Bearer` **only to the host the key belongs to** (one key per host). Some APIs use another header (ElevenLabs: `xi-api-key`); pick the header by host in the app, never let the page choose a header or host.
- Page side: if `window.DOBridge` exists use it, otherwise `fetch()` (works in a desktop browser when the API allows CORS).

## 5. WebView settings
JavaScript on, DOM storage on (keys and settings stay in the app's private storage), file access only for the bundled
asset, `setAllowFileAccessFromFileURLs(false)`, `setAllowUniversalAccessFromFileURLs(false)`, `setTextZoom(100)`,
outside links open in the phone's browser via `shouldOverrideUrlLoading`.

## 6. Keys
The user types API keys into a `type="password"` field in the app's setup page. Never put a key in the page
source, the APK, a commit, a screenshot or chat. Prefer read-only keys; when a service has none, say so on the setup page.

## Check on a real phone
Bar transparency and padding can't be seen in desktop screenshots. Check: status icons readable on both finishes,
nothing under the camera cut-out, bottom keys clear of the gesture bar.
