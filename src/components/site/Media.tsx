import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

import type { MediaItem } from "@/content/media";
import { cn } from "@/lib/utils";

/** Shared loading frame, including cached images and failed downloads. */
export function LoadingImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <ImageFrame key={props.src} {...props} />;
}

function ImageFrame({ className, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const image = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const el = image.current;
    if (el?.complete) setState(el.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  return (
    <span className="image-frame relative block size-full overflow-hidden" data-image-state={state} aria-busy={state === "loading"}>
      {state === "loading" ? <span data-testid="image-skeleton" aria-hidden="true" className="image-skeleton pointer-events-none absolute inset-0 bg-paper" /> : null}
      <img
        {...props}
        ref={image}
        className={cn("size-full object-cover", className)}
        onLoad={(event) => { setState("loaded"); onLoad?.(event); }}
        onError={(event) => { setState("error"); onError?.(event); }}
      />
      {state === "error" ? <span className="absolute inset-0 flex items-center justify-center bg-paper p-4 text-center text-sm text-navy/60">Image unavailable</span> : null}
    </span>
  );
}

/** A still image with reserved space, lazy by default. */
export function Picture({
  item,
  className,
  priority = false,
  alt,
}: {
  item: MediaItem;
  className?: string;
  priority?: boolean;
  /** Override the alt text; pass "" when the image is decorative. */
  alt?: string;
}) {
  return (
    <LoadingImage
      src={item.src}
      alt={alt ?? item.alt}
      width={item.width}
      height={item.height}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("size-full object-cover", className)}
    />
  );
}

function usePrefersStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setStill(mq.matches || conn?.saveData === true);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return still;
}

/**
 * Film frame: the one component every moving image on the site goes through.
 *
 * - Always paints the poster first, so the page never waits for video.
 * - Loads the film only when it nears the viewport, and pauses it when it leaves.
 * - Falls back to the still for reduced motion, data saver, or a failed source.
 * - Without footage, the still drifts slowly so the composition is not static.
 */
export function Film({
  item,
  className,
  mediaClassName,
  priority = false,
  drift = false,
  controls = false,
  hoverPlay = false,
  controlsClassName,
  alt,
}: {
  item: MediaItem;
  className?: string;
  mediaClassName?: string;
  priority?: boolean;
  drift?: boolean;
  controls?: boolean;
  /** Desktop only: play while the pointer is over the frame. */
  hoverPlay?: boolean;
  controlsClassName?: string;
  alt?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const still = usePrefersStill();
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState(false);
  const [wantPlay, setWantPlay] = useState(!hoverPlay);
  const [muted, setMuted] = useState(true);

  const hasFilm = Boolean(item.video) && !still && !failed;

  useEffect(() => {
    const el = frame.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          setInView(e.isIntersecting);
          if (e.isIntersecting) setNear(true);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && wantPlay) {
      v.play().catch(() => setWantPlay(false));
    } else {
      v.pause();
    }
  }, [inView, wantPlay, near, hasFilm]);

  const moving = wantPlay && !still;

  return (
    <div
      ref={frame}
      className={cn("relative overflow-hidden bg-navy", className)}
      {...(hoverPlay
        ? { onPointerEnter: () => setWantPlay(true), onPointerLeave: () => setWantPlay(false) }
        : {})}
    >
      <div
        className={cn("media-inner absolute inset-0", drift && !hasFilm && "drift")}
        style={drift && !hasFilm ? { animationPlayState: moving && inView ? "running" : "paused" } : undefined}
      >
        <Picture
          item={item}
          priority={priority}
          {...(mediaClassName ? { className: mediaClassName } : {})}
          {...(alt !== undefined ? { alt } : {})}
        />
      </div>

      {hasFilm && near && item.video ? (
        <video
          ref={video}
          className={cn("absolute inset-0 size-full object-cover", mediaClassName)}
          muted={muted}
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          poster={item.src}
          aria-label={alt ?? item.alt}
          onError={(e) => {
            // A skipped <source> also reports an error; only give up when no source is left.
            const v = e.currentTarget;
            if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setFailed(true);
          }}
        >
          {item.video.mobile ? <source src={item.video.mobile} type="video/mp4" media="(max-width: 767px)" /> : null}
          {item.video.webm ? <source src={item.video.webm} type="video/webm" /> : null}
          <source src={item.video.desktop} type="video/mp4" />
          {item.video.captions ? <track kind="captions" src={item.video.captions} srcLang="en" label="English" /> : null}
        </video>
      ) : null}

      {controls && !still && (hasFilm || drift) ? (
        <div className={cn("absolute z-10 flex items-center gap-2", controlsClassName ?? "bottom-5 right-5")}>
          {hasFilm && item.video?.hasAudio ? (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              aria-pressed={!muted}
              className="grid size-11 place-items-center border border-ivory/40 text-ivory transition-colors hover:bg-ivory hover:text-navy"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setWantPlay((p) => !p)}
            aria-label={wantPlay ? "Pause background motion" : "Play background motion"}
            aria-pressed={!wantPlay}
            className="grid size-11 place-items-center border border-ivory/40 text-ivory transition-colors hover:bg-ivory hover:text-navy"
          >
            {wantPlay ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
