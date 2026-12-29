export type Media = {
  type: "image" | "video";
  src: string;
  caption: string;
  alt?: string;
  portrait?: boolean;
};

export type Project = {
  name: string;
  description: string;
  tags: string;
  /** Lay the media out in the multi-column grid. */
  grid: boolean;
  media: Media[];
};

const v = (src: string, caption: string, portrait = false): Media => ({
  type: "video",
  src,
  caption,
  portrait,
});

const img = (src: string, caption: string, alt: string, portrait = false): Media => ({
  type: "image",
  src,
  caption,
  alt,
  portrait,
});

// Projects in the order they appear on the Work page.
export const projects: Project[] = [
  {
    name: "Instrument MFA Thesis",
    description:
      "Printed manual and lecture/performance covering a 3-year inquiry into the creation of graphic instruments, and interactive tools for audio reactive typography and design.",
    tags: "motion print",
    grid: false,
    media: [
      img("/assets/index/instrument/instrument_book.png", "Instrument thesis book", "Instrument book spread"),
      v("/assets/index/instrument/bookCompressed.mp4", "Instrument thesis book and lecture contents"),
      v("/assets/index/instrument/instrumentReelShort.mp4", "Instrument lecture content"),
    ],
  },
  {
    name: "RISD CTC Visual Identity",
    description:
      "Visual identity created for RISD's newest academic program since 1996. Inspired by historical logic diagrams, the system aims to continually express the relationships between computers, technology, & culture.",
    tags: "identity motion",
    grid: true,
    media: [
      v("/assets/index/ctc/ctcGenerativeLogoTool(compressed).mp4", "CTC Custom generative Logo Tool"),
      img("/assets/index/ctc/ctc_schedulePoster.png", "Printed materials for class programming", "CTC Schedule Poster"),
      v("/assets/index/ctc/ctcMain(compressed).mp4", "Motion system applied to social media assets"),
      img("/assets/index/ctc/ctc_sign.png", "Signage for MSHR performance 2024", "CTC Sign", true),
      v("/assets/index/ctc/social(compressed).mp4", "various introductory social media assets"),
      img("/assets/index/ctc/MM_Bag_BG-I-13.png", "Various swag and ephemeral items", "CTC Graphic", true),
    ],
  },
  {
    name: "Open Sky Visual Identity",
    description:
      "Printed and digital materials created for OPEN SKY, an independent exhibition of mediums exploring data & authorship. Designed in collaboration with Clinton Van Arnam.",
    tags: "identity motion print",
    grid: true,
    media: [
      v("/assets/index/openSky/openSkyPoster.mp4", "Primary exhibition motion poster for social media", true),
      img("/assets/index/openSky/poster_02.png", "Open Sky Risograph Poster", "poster in hand", true),
      img("/assets/index/openSky/openSkyTakeaways.jpg", "printed gallery takeaways", "printed gallery takeaways"),
    ],
  },
  {
    name: "White Alcove Visual Identity",
    description:
      "Visual identity, packaging and social media materials created for White Alcove. Illustration work by Shuhua Xiong.",
    tags: "identity motion print",
    grid: true,
    media: [
      v("/assets/index/whiteAlcove/00_WA.mp4", "White Alcove record packaging", true),
      v("/assets/index/whiteAlcove/01_WA.MP4", "White Alcove social materials", true),
      img("/assets/index/whiteAlcove/02_WA.jpg", "White Alcove visual identity", "White Alcove visual identity & packaging"),
    ],
  },
  {
    name: "RISD Museum Digital Guide & Wayfinding",
    description:
      "Redesign and reimagining of digital touchpoints throughout the RISD Museum. Created as a part of the RISD Museum Digital Initiatives team with Lucy Nguyen Pham & Saatchi Mehta.",
    tags: "product motion",
    grid: true,
    media: [
      v("/assets/index/risdMuseum/main-all.mp4", "Primary User Experience touchpoints for the digital guide"),
      v("/assets/index/risdMuseum/directory+admissions.mp4", "Digital Directory & Admissions Screens"),
    ],
  },
  {
    name: "Various Flora Exhibition Concept & Identity",
    description:
      "Visual identity and exhibition concept for Various Flora, an installation exploring floral forms through the lens of machine learning.",
    tags: "identity motion exhibition",
    grid: true,
    media: [
      v("/assets/index/variousFlora/variousFloraPoster.mp4", "Motion poster for social & digital displays", true),
      v("/assets/index/variousFlora/01.mp4", "Various Flora AR User Experience", true),
      img("/assets/index/variousFlora/DSCF3890 1.png", "Music for gardens tape cassette cover and recordings", "tape label", true),
      img("/assets/index/variousFlora/vf_garden.png", "Music for gardens tape cassette cover and recordings", "garden with AR Targets"),
      img("/assets/index/variousFlora/DSCF3870.png", "Installation view of Various Flora", "garden with AR Targets"),
    ],
  },
  {
    name: "OSCII Hybrid Typeface",
    description:
      "OSCII is a typeface created by audio. Each letterform is generated through audio signals that are mapped to XY coordinates and output via web application or hardware vector displays.",
    tags: "typeface motion",
    grid: true,
    media: [
      v("/assets/index/OSCII/osci.mp4", "OSCII type tester web application", true),
      img("/assets/index/OSCII/oscii_01.png", "OSCII hardware vector display", "oscii hardware vector display"),
      v("/assets/index/OSCII/wysiwhy(comp).mp4", "3D symbols and glyphs in motion"),
    ],
  },
  {
    name: "LRAD Tactical Reader",
    description:
      "Printed publication and 3D models inspired by tactical policing materials. Created as research output into militarized audio technologies.",
    tags: "typeface motion",
    grid: true,
    media: [
      v("/assets/index/LRAD/lrad_01.mp4", "LRAD Tactical Reader", true),
      v("/assets/index/LRAD/lrad_00.mp4", "LRAD 3D Renderings", true),
    ],
  },
  {
    name: "Ambience as Noise Exhibition",
    description:
      "Identity and exhibition concept for Ambience as Noise, a series of audio performances in response to Luigi Russolo's 1913 manifesto \"The Art of Noise\". Created in collaboration with Clinton Van Arnam and Femi Shonuga-Fleming.",
    tags: "identity exhibition print",
    grid: true,
    media: [
      img("/assets/index/aan/02_aan.jpg", "social media exhibition ephemera", "social media exhibition ephemera", true),
      img("/assets/index/aan/01_aan.png", "printed exhibition manifesto and program", "printed exhibition manifesto and program", true),
      img("/assets/index/aan/00_aan.png", "printed exhibition manifesto and program", "printed exhibition manifesto and program", true),
    ],
  },
  {
    name: "Mycelial Networks",
    description:
      "An exploration into natural systems and noise algorithms. This custom software generates audio reactive visualizations of mycelial networks.",
    tags: "motion print AI",
    grid: true,
    media: [
      v("/assets/index/mycelial/mycelial.mp4", "rendering of mycelial networks", true),
      img("/assets/index/mycelial/mycelial.png", "Output spread from printed publication", "printed spread", true),
    ],
  },
  {
    name: "YouthMode Revisited: Shanzhai Optimism",
    description:
      "A revisiting of K-Hole's emblematic \"YouthMode\" trend report from 2013. Once slated as a report on freedom, Shanzhai Optimism reflects a shift of reality in a new age of capitalism, and technological determinism: Sloptimism.",
    tags: "motion AI",
    grid: true,
    media: [
      img("/assets/index/yM/00_sO.png", "Shanzhai Optimism Document", "printed PDF document", true),
      v("/assets/index/yM/01_sO(comp).mp4", "Various Spreads as single page PDF document", true),
    ],
  },
  {
    name: "Chips Act Generative Tool",
    description:
      "Created in response to the Chips & Science Act, this custom generative audio-visual tool generates and plays microchip and silicon forms in real-time.",
    tags: "motion AI",
    grid: true,
    media: [
      v("/assets/index/chipsAct/chipsact_01.mp4", "Chips Act Generative Tool", true),
      v("/assets/index/chipsAct/chipsAct_pt2.mp4", "Chips Act Generative Tool", true),
    ],
  },
  {
    name: "Hypermedia",
    description:
      "Branding for a hypothetical brand and subscription service for cybernetic audio content through extractive capitalistic SaaS wellness platform strategies. Created in collaboration with Clinton Van Arnam.",
    tags: "motion AI",
    grid: true,
    media: [
      v("/assets/index/hypermedia/Comp 1.mp4", "in app purchase advertisements", true),
      v("/assets/index/hypermedia/hypermediaClipComp.mp4", "Excerpt from Hypermedia Product Reel", true),
    ],
  },
  // DigitalOcean is hidden on the live site. Its videos are in public/assets/index/digitalocean/.
  // To bring it back, add an entry here:
  // {
  //   name: "DigitalOcean",
  //   description: "Product and strategy for DigitalOcean's new user experience, onboarding and brand design.",
  //   tags: "motion product",
  //   grid: false,
  //   media: [
  //     v("/assets/index/digitalocean/reel.mp4", "Product Design, Illustration & motion design system components"),
  //     v("/assets/index/digitalocean/zoom 2.mp4", "New user onboarding experience and brand design"),
  //   ],
  // },
  {
    name: "Docker",
    description: "Product design and motion design for Docker's AI agent, Gordon.",
    tags: "motion product",
    grid: false,
    media: [
      v("/assets/index/docker/03.mp4", "Docker overview"),
      v("/assets/index/docker/gordonOverview.mp4", "Docker Gordon overview"),
    ],
  },
];
