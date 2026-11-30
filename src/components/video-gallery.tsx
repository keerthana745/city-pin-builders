import { useState } from "react";
import { Play, ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSite, safeHttpsUrl } from "@/lib/site";
export function youtubeId(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1);
    if (u.hostname === "youtube.com" || u.hostname === "www.youtube.com")
      return u.pathname.startsWith("/shorts/")
        ? (u.pathname.split("/")[2] ?? "")
        : (u.searchParams.get("v") ?? "");
    return "";
  } catch {
    return "";
  }
}
export function VideoGallery({ limit }: { limit?: number }) {
  const { videos } = useSite();
  const [selected, setSelected] = useState<(typeof videos)[number] | null>(null);
  return (
    <>
      <div className="video-grid">
        {videos.slice(0, limit ?? videos.length).map((v) => {
          const yt = youtubeId(v.url);
          const instagram = v.url.includes("instagram.com");
          return (
            <article className="video-card" key={v.id}>
              <div className="video-cover">
                <span className="video-platform flex items-center gap-1">
                  {instagram ? <Instagram size={11} /> : <Youtube size={11} />}{" "}
                  {instagram ? "Instagram Reels" : "YouTube"}
                </span>
                <div className="text-primary">
                  {instagram ? (
                    <Instagram size={38} strokeWidth={1} />
                  ) : (
                    <Youtube size={38} strokeWidth={1} />
                  )}
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute bottom-4 right-4 rounded-full"
                  aria-label={`Watch ${v.title}`}
                  onClick={() => setSelected(v)}
                >
                  <Play size={16} />
                </Button>
              </div>
              <div className="video-info">
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.category}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Open ${v.title}`}
                  onClick={() => setSelected(v)}
                >
                  <ArrowUpRight />
                </Button>
              </div>
            </article>
          );
        })}
      </div>
      {!videos.length && <p className="section-intro">New videos are on the way.</p>}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-xl">
          <DialogTitle className="font-display text-3xl">{selected?.title}</DialogTitle>
          <DialogDescription>{selected?.category}</DialogDescription>
          {selected && youtubeId(selected.url) ? (
            <iframe
              title={selected.title}
              src={`https://www.youtube.com/embed/${youtubeId(selected.url)}`}
              className="w-full aspect-video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : selected?.url.includes("instagram.com/reel/") ? (
            <iframe
              title={selected.title}
              src={`${selected.url.replace(/\/$/, "")}/embed/`}
              className="w-full h-[460px] border-0"
              allowFullScreen
            />
          ) : null}
          {selected && (
            <Button asChild variant="outline">
              <a href={safeHttpsUrl(selected.url)} target="_blank" rel="noopener noreferrer">
                Watch on {selected.url.includes("instagram.com") ? "Instagram" : "YouTube"}{" "}
                <ArrowUpRight />
              </a>
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
