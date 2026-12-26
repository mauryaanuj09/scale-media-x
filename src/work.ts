/* PROJECTS: shown on the page work.html, and the ones with `home` on the homepage too.
   Order here = order on the page. Only show a business that has said yes to it.

   delivered  the number in the headings
   experience how many years, on the homepage: first screen and yellow sticker
   id         name of the pictures in public/assets/work/
                <id>.webp                 homepage card, 1200 x 900
                <id>-1.webp, <id>-2.webp  the real pieces, in the order of "pieces"
                <id>-flyer.webp           our flyer about the project, 4:5 (only with flyer: true)
   tags       what the business is, and where
   done       what we did, one short line each
   cover      what the homepage card shows, for people who cannot see it
   pieces     a short caption for each piece
   layout     optional. Where each piece lies: [left, top, width, tilt], in % of the width of the space.
              height = how tall that space is, in % of its width. Without it the pieces open like a hand of cards. */

export const delivered = "150+";
export const experience = "7+";

type Spot = [left: number, top: number, width: number, tilt: number];
export type Project = {
  id: string; name: string; tags: string[]; done: string[]; cover: string; pieces: string[];
  flyer?: boolean; home?: boolean; layout?: { height: number; spots: Spot[] };
};

export const work: Project[] = [
  {
    id: "affinity",
    name: "Affinity Global Medicare",
    tags: ["Medical travel", "New Delhi"],
    done: ["Website management", "Conversion tracking", "114 ad images in five languages", "32-second video ad"],
    cover: "Affinity Global Medicare ads in French, English, Arabic and Bangla",
    pieces: ["Ad in English", "Ad in Arabic", "Ad in French", "Ad in Bangla"],
    flyer: true,
    home: true,
  },
  {
    id: "solarfix",
    name: "SolarfiX",
    tags: ["Rooftop solar", "Delhi"],
    done: ["Website management", "Meta Ads and Google Ads management", "Posters and 2D videos in Hindi", "15-day content calendar"],
    cover: "Three SolarfiX posters in Hindi about the PM Surya Ghar solar scheme",
    pieces: ["Poster: scheme update", "Poster: Delhi subsidy", "Poster: what to do now"],
    flyer: true,
  },
  {
    id: "cosmora",
    name: "Cosmora International",
    tags: ["Equestrian and leather goods", "Kanpur"],
    done: ["Full website, five pages", "24 products in five categories", "WhatsApp enquiry button", "Quote request for buyers"],
    cover: "The Cosmora International website on a computer and a phone",
    pieces: ["Home page", "Product range", "On a phone"],
    layout: { height: 84, spots: [[0, 0, 80, -2], [20, 33, 78, 2], [2, 36, 22, -4]] },
    flyer: true,
    home: true,
  },
  {
    id: "kapvita",
    name: "KapVita",
    tags: ["Animal feed supplements", "Kanpur"],
    done: ["Social media marketing", "Meta Ads", "30-second video for FEED+", "Product pages for the company diary"],
    cover: "A KapVita product page and two scenes from the FEED+ video",
    pieces: ["Product page", "FEED+ video, opening", "FEED+ video, product"],
    layout: { height: 64, spots: [[29, 0, 42, 0], [2, 7, 30, -7], [68, 7, 30, 7]] },
    flyer: true,
    home: true,
  },
  {
    id: "priana",
    name: "Priana Clothing",
    tags: ["T-shirt store", "Online"],
    done: ["Shopify store design", "Shipping and cash on delivery setup", "Search titles"],
    cover: "The Priana Clothing store on a computer and a phone",
    pieces: ["Store on a computer", "Store on a phone"],
    layout: { height: 68, spots: [[0, 5, 88, -2], [73, 8, 26, 4]] },
    flyer: true,
  },
  {
    id: "shekhaar-parate",
    name: "Dr. Shekhaar Parate",
    tags: ["Business coach", "SkywinX Business Academy"],
    done: ["Workshop landing page", "Registration form", "Confirmation page", "Ad plan"],
    cover: "Landing page, registration form and confirmation page of a sales workshop",
    pieces: ["Landing page headline", "Registration form", "Confirmation page"],
    layout: { height: 76, spots: [[2, 1, 96, -2], [6, 23, 37, -3], [46, 25, 48, 3]] },
    flyer: true,
  },
  {
    id: "future-gadgets",
    name: "Future Gadgets",
    tags: ["Earbuds and smartwatches", "New Delhi"],
    done: ["Titles and descriptions for 135 products", "Google Merchant Center feed", "Store policies"],
    cover: "Two search listings written for Future Gadgets",
    pieces: ["Listing for the store", "Listing for a product"],
    layout: { height: 80, spots: [[0, 1, 76, -3], [22, 35, 76, 2]] },
    flyer: true,
  },
];

const words = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const count = words[work.length] ?? String(work.length);

/** Everything there is to look at for a project: its pieces, then our flyer. */
export const pictures = (p: Project) => [
  ...p.pieces.map((caption, i) => ({ caption, src: `/assets/work/${p.id}-${i + 1}.webp` })),
  ...(p.flyer ? [{ caption: "Our project flyer", src: `/assets/work/${p.id}-flyer.webp` }] : []),
];
