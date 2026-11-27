/**
 * Scene data for the scroll-scrub journey.
 *
 * One continuous dusk walk through a house, delivered as four contiguous
 * slices of the same take so each chapter owns its own stretch of the film.
 * Every poster is the exact first frame of the encoded clip beside it.
 */
import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";

/** Brand tokens for the journey layer. */
export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#a8c4b0",
  background: "#131711",
  ink: "#f5f0e6",
  muted: "#c2bbac",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    body: "The first ten seconds inside a door decide what a buyer remembers for the next ten years. I stage for that moment.",
    clip: "/assets/world/scene-01.mp4",
    id: "scene-01",
    kicker: "Chapter one",
    label: "Approach",
    linger: 0.25,
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.jpg",
    poster: "/assets/world/scene-01-poster.jpg",
    scroll: 1.25,
    title: "Homes do not sell themselves.",
  },
  {
    body: "A hallway tells you what a listing photo never will. We read it together, in person, at the hour the light actually falls.",
    clip: "/assets/world/scene-02.mp4",
    id: "scene-02",
    label: "Threshold",
    linger: 0.2,
    mobileClip: "/assets/world/scene-02-mobile.mp4",
    mobilePoster: "/assets/world/scene-02-mobile-poster.jpg",
    poster: "/assets/world/scene-02-poster.jpg",
    scroll: 1.25,
    title: "Then the door opens.",
  },
  {
    body: "Price is a story about light, proportion, and what sits behind the next wall. I tell that story before the first showing.",
    clip: "/assets/world/scene-03.mp4",
    id: "scene-03",
    kicker: "Chapter three",
    label: "The room",
    linger: 0.25,
    mobileClip: "/assets/world/scene-03-mobile.mp4",
    mobilePoster: "/assets/world/scene-03-mobile-poster.jpg",
    poster: "/assets/world/scene-03-poster.jpg",
    scroll: 1.25,
    title: "This is where the number changes.",
  },
  {
    body: "Offer, conditions, closing date, keys. I hold the timeline so nothing slips between accepted and funded.",
    clip: "/assets/world/scene-04.mp4",
    id: "scene-04",
    label: "Handover",
    linger: 0.2,
    mobileClip: "/assets/world/scene-04-mobile.mp4",
    mobilePoster: "/assets/world/scene-04-mobile-poster.jpg",
    poster: "/assets/world/scene-04-poster.jpg",
    scroll: 1.25,
    title: "Yours, on paper.",
  },
];
