// -----------------------------------------------------------------------------
// PAGE MEDIA REGISTRY
// One place to wire cinematic videos (Google Flow etc.) into pages.
// To add a video later:
//   1. Put the file in /public/media (and a poster frame .jpg next to it).
//   2. Add { src, poster } to the right page below. No other code changes needed.
// A page with no `video` falls back to its `image`.
// -----------------------------------------------------------------------------
import { landscape, fields, plots, heroVideo, heroPoster } from "./media";

export type PageVideo = { src: string; poster: string };
export type PageMedia = { image: string; video?: PageVideo };

export const pageMedia = {
  home: { image: heroPoster.url, video: { src: heroVideo.url, poster: heroPoster.url } },
  about: {
    image: fields.url,
    video: { src: "/media/about-brand-film.mp4", poster: "/media/about-brand-film.jpg" },
  },
  projects: { image: plots.url } as PageMedia, // TODO: residential plots / layout aerial video
  locations: {
    image: landscape.url,
    video: {
      src: "/media/locations-aerial-towns.mp4",
      poster: "/media/locations-aerial-towns.jpg",
    },
  },
  services: {
    image: fields.url,
    video: {
      src: "/media/services-agricultural-land.mp4",
      poster: "/media/services-agricultural-land.jpg",
    },
  },
  gallery: {
    image: plots.url,
    video: { src: "/media/gallery-drone-land.mp4", poster: "/media/gallery-drone-land.jpg" },
  },
  videos: { image: landscape.url } as PageMedia,
  // Contact uses the client banner artwork (headline text is part of the image).
  contact: { image: "/media/contact-hero.jpg" } as PageMedia,
};

// Cinematic clips shown in the Gallery "Cinematic land footage" row.
export const galleryClips: { title: string; video: PageVideo }[] = [
  { title: "Drone view of residential land", video: pageMedia.gallery.video },
  { title: "Aerial view of residential plots", video: pageMedia.home.video },
  { title: "Agricultural land", video: pageMedia.services.video },
];

// Construction progress video. Leave undefined until the client's video is provided;
// the Gallery "Construction progress" section only appears when this is set.
export const constructionVideo: PageVideo | undefined = undefined as PageVideo | undefined;
