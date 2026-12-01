import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Instagram, Play, Youtube, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import type { PageMedia, PageVideo } from "@/lib/page-media";
import { youtubeThumb, type VideoItem } from "@/lib/videos";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Returns [ref, inView]. Fires once visible, and tracks leaving/entering when `track` is set. */
function useInView<T extends Element>(track = false, margin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) {
          setInView(true);
          if (!track) io.disconnect();
        } else if (track) setInView(false);
      },
      { rootMargin: margin, threshold: track ? 0.25 : 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [track, margin]);
  return [ref, inView] as const;
}

/**
 * Muted, looping, inline video. Plays only while on screen (saves battery/data),
 * is skipped entirely for reduced-motion users, and loads metadata only until needed.
 */
export function LoopVideo({
  video,
  className = "",
  label,
}: {
  video: PageVideo;
  className?: string;
  label?: string;
}) {
  const [wrap, visible] = useInView<HTMLDivElement>(true);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v || prefersReducedMotion()) return;
    if (visible) void v.play().catch(() => undefined);
    else v.pause();
  }, [visible]);
  return (
    <div ref={wrap} className={`loop-video ${className}`}>
      <video
        ref={vid}
        className="bg-video"
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload={visible ? "auto" : "metadata"}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        tabIndex={-1}
      />
    </div>
  );
}

/**
 * Full-width page opener: cinematic video if the page has one, otherwise a land photograph.
 * `banner` = the image already carries its own headline (client artwork). On wide screens it is
 * shown untouched; on portrait/tablet screens the artwork is cropped to its picture and the real
 * text is shown beneath it, so nothing is cut off.
 */
export function PageHero({
  media,
  eyebrow,
  title,
  children,
  actions,
  banner = false,
  scrollTo,
}: {
  media: PageMedia;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  banner?: boolean;
  scrollTo?: string;
}) {
  return (
    <section
      className={`page-hero${banner ? " is-banner" : ""}`}
      style={banner ? undefined : { backgroundImage: `url(${media.video?.poster ?? media.image})` }}
    >
      {media.video ? (
        <LoopVideo video={media.video} className="page-hero-media" />
      ) : (
        <img className="page-hero-media" src={media.image} alt="" fetchPriority="high" />
      )}
      <div className="page-hero-shade" />
      <div className="container-wide page-hero-inner">
        <div className="page-hero-copy">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          {children && <p>{children}</p>}
          {actions && <div className="hero-actions">{actions}</div>}
        </div>
      </div>
      {scrollTo && (
        <a href={scrollTo} className="scroll-cue" aria-label="Scroll to content">
          <ChevronDown size={28} />
        </a>
      )}
    </section>
  );
}

/** Connected progress timeline: the gold line fills as you scroll; vertical on small screens. */
export function Timeline({
  steps,
}: {
  steps: { icon: LucideIcon; title: string; text: string }[];
}) {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setP(1);
      return;
    }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = (vh * 0.78 - r.top) / Math.max(r.height, 1);
      setP(Math.min(1, Math.max(0, v * 1.12)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const n = steps.length;
  return (
    <ol ref={ref} className="timeline" style={{ ["--p" as string]: p, ["--n" as string]: n }}>
      <span className="timeline-line" aria-hidden="true">
        <span className="timeline-fill" />
      </span>
      {steps.map((s, i) => {
        const on = p >= (i + 0.35) / n;
        return (
          <li key={s.title} className={on ? "is-on" : ""}>
            <span className="timeline-dot">
              <s.icon size={26} strokeWidth={1.6} />
              <b>{i + 1}</b>
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------- YouTube ---------------- */
export function YouTubePlayer({
  id,
  title,
  className = "",
}: {
  id: string;
  title: string;
  className?: string;
}) {
  // Plays automatically (muted, looping) while on screen; unmounted when scrolled away.
  const [ref, visible] = useInView<HTMLDivElement>(true, "0px");
  const auto = visible && !prefersReducedMotion();
  const [clicked, setClicked] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0`;
  return (
    <div ref={ref} className={`yt-player ${className}`}>
      {auto || clicked ? (
        <iframe
          title={title}
          src={src}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setClicked(true)} aria-label={`Play: ${title}`}>
          <img src={youtubeThumb(id)} alt="" loading="lazy" />
          <span className="play-badge">
            <Play size={22} fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------------- Instagram ---------------- */
export function InstagramReel({ item, index }: { item: VideoItem; index: number }) {
  // The embed loads on its own when scrolled into view. (Instagram controls playback inside
  // its own player, so it may still ask the visitor to tap play.)
  const [ref, visible] = useInView<HTMLDivElement>(true, "0px");
  return (
    <div className="reel-card">
      <div ref={ref} className="reel-frame">
        {visible ? (
          <iframe
            title={`City Pin Builders Instagram video ${index + 1}`}
            src={item.embed}
            allowFullScreen
          />
        ) : (
          <div className="reel-cover" aria-hidden="true">
            <Instagram size={34} strokeWidth={1.2} />
          </div>
        )}
      </div>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="reel-link">
        Open on Instagram <ArrowUpRight size={13} />
      </a>
    </div>
  );
}

/** One card for any library item, laid out in a portrait (9:16) frame. */
export function VideoCard({
  item,
  index,
  delay = 0,
}: {
  item: VideoItem;
  index: number;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="video-tile">
      {item.platform === "instagram" ? (
        <InstagramReel item={item} index={index} />
      ) : (
        <div className="reel-card">
          <YouTubePlayer id={item.id} title={item.title} className="is-short" />
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="reel-link">
            {item.title} <Youtube size={13} />
          </a>
        </div>
      )}
    </Reveal>
  );
}
