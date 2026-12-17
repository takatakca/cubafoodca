import { useEffect, useRef, useState, type ImgHTMLAttributes, type Ref, type VideoHTMLAttributes } from "react";
import { useI18n } from "@/i18n";
import { isMediaPublished } from "@/lib/media-availability";
import { cn } from "@/lib/utils";

/** Honest placeholder used wherever a project media file is not published or fails to load. */
export function MediaUnavailable({ className, failed = false }: { className?: string | undefined; failed?: boolean }) {
  const { t } = useI18n();
  return (
    <div
      data-media-fallback="notice"
      className={cn("flex items-center justify-center bg-charcoal p-6 text-center text-cream", className)}
    >
      <p className="eyebrow max-w-xs opacity-70">
        {t(failed ? {
          en: "This field recording could not be loaded.",
          es: "No se pudo cargar este archivo de la visita.",
          fr: "Impossible de charger ce document de terrain.",
        } : {
          en: "Field footage will appear here once the project team publishes the files.",
          es: "Las imágenes de campo aparecerán aquí cuando el equipo del proyecto publique los archivos.",
          fr: "Les images de terrain apparaîtront ici dès que l'équipe du projet aura publié les fichiers.",
        })}
      </p>
    </div>
  );
}

/** Invisible stand-in for decorative media: keeps layout, shows nothing broken. */
function BlankMedia({ className }: { className?: string | undefined }) {
  return <div data-media-fallback="blank" aria-hidden className={cn("bg-charcoal/60", className)} />;
}

type SafeVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "poster"> & {
  src?: string | undefined;
  poster?: string | undefined;
  /** Decorative background footage: show nothing instead of a notice when unavailable. */
  decorative?: boolean;
  videoRef?: Ref<HTMLVideoElement>;
};

export function SafeVideo({ src, poster, decorative, videoRef, className, onError, autoPlay = false, ...rest }: SafeVideoProps) {
  const [failed, setFailed] = useState(false);
  const [motionPreferenceReady, setMotionPreferenceReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const local = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (local.current?.error) setFailed(true);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;

    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mediaQuery) {
      setPrefersReducedMotion(false);
      setMotionPreferenceReady(true);
      return;
    }

    const synchronizeMotionPreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      setMotionPreferenceReady(true);

      if (reduced) {
        local.current?.pause();
      } else if (local.current) {
        void local.current.play().catch(() => undefined);
      }
    };

    synchronizeMotionPreference();
    mediaQuery.addEventListener("change", synchronizeMotionPreference);
    return () => mediaQuery.removeEventListener("change", synchronizeMotionPreference);
  }, [autoPlay]);

  if (!src || !isMediaPublished(src) || failed) {
    return decorative ? <BlankMedia className={className} /> : <MediaUnavailable className={className} failed={failed} />;
  }

  return (
    <video
      {...rest}
      autoPlay={shouldAutoplayVideo(autoPlay, motionPreferenceReady, prefersReducedMotion)}
      ref={(node) => {
        local.current = node;
        if (typeof videoRef === "function") videoRef(node);
        else if (videoRef) (videoRef as { current: HTMLVideoElement | null }).current = node;
      }}
      src={src}
      {...(poster && isMediaPublished(poster) ? { poster } : {})}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}

/** Autoplay is enabled only after the browser confirms reduced motion is not requested. */
export function shouldAutoplayVideo(autoPlay: boolean, preferenceReady: boolean, prefersReducedMotion: boolean): boolean {
  return autoPlay && preferenceReady && !prefersReducedMotion;
}

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string | undefined;
  /** "blank" shows nothing visible; "notice" shows the honest placeholder. Default: blank when decorative. */
  fallback?: "blank" | "notice";
};

export function SafeImage({ src, alt, className, fallback, onError, ...rest }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const local = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = local.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (!src || !isMediaPublished(src) || failed) {
    const mode = fallback ?? (alt ? "notice" : "blank");
    return mode === "notice" ? <MediaUnavailable className={className} failed={failed} /> : <BlankMedia className={className} />;
  }

  return (
    <img
      {...rest}
      decoding={rest.decoding ?? (rest.loading === "lazy" ? "async" : undefined)}
      ref={local}
      src={src}
      alt={alt ?? ""}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
