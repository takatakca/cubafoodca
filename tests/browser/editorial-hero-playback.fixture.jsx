import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { EditorialHero } from "../../src/components/site/editorial";
import { FIELD_MEDIA } from "../../src/content/media";
import { I18nProvider, useI18n } from "../../src/i18n";
import { setPublishedMedia } from "../../src/lib/media-availability";

// This local-only fixture deliberately bypasses the missing-asset gate so the
// component's controls can be exercised without publishing or fetching media.
setPublishedMedia("all");
window.__cubafoodPlaybackMode = "resolve";
window.__cubafoodPlayCalls = 0;
window.__cubafoodUnhandledRejections = 0;
window.addEventListener("unhandledrejection", () => {
  window.__cubafoodUnhandledRejections += 1;
});

function PlaybackHarness() {
  const { setLang } = useI18n();

  useEffect(() => {
    const video = document.querySelector("header video");
    if (!video) {
      window.__cubafoodFixtureError = "EditorialHero did not render a video element";
      return;
    }

    let playing = false;
    Object.defineProperty(video, "paused", {
      configurable: true,
      get: () => !playing,
    });

    video.play = () => {
      window.__cubafoodPlayCalls += 1;
      if (window.__cubafoodPlaybackMode === "reject") {
        return Promise.reject(new DOMException("Simulated browser playback denial", "NotAllowedError"));
      }
      if (window.__cubafoodPlaybackMode === "pending") {
        return new Promise((resolve) => {
          window.__cubafoodResolvePlayback = () => {
            playing = true;
            video.dispatchEvent(new Event("play"));
            resolve();
          };
        });
      }
      playing = true;
      video.dispatchEvent(new Event("play"));
      return Promise.resolve();
    };

    video.pause = () => {
      playing = false;
      video.dispatchEvent(new Event("pause"));
    };
    window.__cubafoodVideo = video;
  }, []);

  return (
    <>
      <nav aria-label="Playback QA language">
        <button type="button" data-lang="en" onClick={() => setLang("en")}>English</button>
        <button type="button" data-lang="es" onClick={() => setLang("es")}>Español</button>
        <button type="button" data-lang="fr" onClick={() => setLang("fr")}>Français</button>
      </nav>
      <EditorialHero title="Playback QA" media={{ video: FIELD_MEDIA.clip1.src }} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <I18nProvider>
    <main>
      <p id="fixture-ready">CUBAFOOD playback fixture READY</p>
      <PlaybackHarness />
    </main>
  </I18nProvider>,
);
