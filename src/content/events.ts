export type EventPhoto = {
  id: string;
  src: string;
  alt: string;
  position: string;
  /** Desktop bento layout role: "hero" (2x2), "tall" (1x2), "wide" (2x1), "tile" (1x1) */
  span: "hero" | "tall" | "wide" | "tile";
};

export const eventsCopy = {
  eyebrow: "Cultural & Community Gatherings",
  headingStart: "My",
  headingAccent: "Events",
  intro: "Moments from stage programmes, patriotic tributes, and cultural evenings.",
} as const;

export const eventPhotos: EventPhoto[] = [
  {
    id: "event-11",
    src: "/images/events/event-11.jpg",
    alt: "Grand outdoor stage with an Indian tricolour LED backdrop and performers during the evening programme",
    position: "center",
    span: "hero",
  },
  {
    id: "event-01",
    src: "/images/events/event-01.jpg",
    alt: "Host in traditional golden embroidered attire and turban addressing the audience on stage",
    position: "center 18%",
    span: "tall",
  },
  {
    id: "event-09",
    src: "/images/events/event-09.jpg",
    alt: "Dignitaries lighting the ceremonial lamp on stage in front of the Veeranjali 25 backdrop",
    position: "center 30%",
    span: "tile",
  },
  {
    id: "event-10",
    src: "/images/events/event-10.jpg",
    alt: "Chief guests and dignitaries seated in the front row during the Veeranjali cultural evening",
    position: "center 20%",
    span: "tile",
  },
  {
    id: "event-02",
    src: "/images/events/event-02.jpg",
    alt: "Two vocalists performing with tanpuras on stage under blue stage lighting",
    position: "center 35%",
    span: "wide",
  },
  {
    id: "event-03",
    src: "/images/events/event-03.jpg",
    alt: "Female vocalist singing on stage in traditional attire",
    position: "center 18%",
    span: "tall",
  },
  {
    id: "event-04",
    src: "/images/events/event-04.jpg",
    alt: "Stage artist portraying Krishna with a flute under blue spotlights",
    position: "center 20%",
    span: "tall",
  },
  {
    id: "event-05",
    src: "/images/events/event-05.jpg",
    alt: "Speaker in golden traditional attire speaking into a microphone on stage",
    position: "center 20%",
    span: "tile",
  },
  {
    id: "event-06",
    src: "/images/events/event-06.jpg",
    alt: "Three female singers performing together on stage",
    position: "center 20%",
    span: "tile",
  },
  {
    id: "event-07",
    src: "/images/events/event-07.jpg",
    alt: "Vocalist in white tricolour-themed kurta playing the harmonium on stage",
    position: "center 20%",
    span: "tile",
  },
  {
    id: "event-08",
    src: "/images/events/event-08.jpg",
    alt: "Three hosts seated on stage in front of an orange LED backdrop",
    position: "center 25%",
    span: "tile",
  },
  {
    id: "event-12",
    src: "/images/events/event-12.jpg",
    alt: "Musician performing at the harmonium in front of a freedom fighters tribute backdrop",
    position: "center 25%",
    span: "tile",
  },
  {
    id: "event-13",
    src: "/images/events/event-13.jpg",
    alt: "Dignitary being honoured with a saffron turban on stage",
    position: "center 20%",
    span: "tile",
  },
];
