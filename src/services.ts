/* THE SERVICES LIST. To add a service, copy one block, change the text and save.
   The Services cards, the count in the heading, the moving strip and the contact form all read this list.
   Order here = order on the page.

   id       small letters, different for each service
   name     big title on the card
   short    name in the moving strip (leave out to use name)
   line     one sentence under the title
   includes what the client gets, four points look best
   tone     cobalt, yellow, sky, coral or navy (leave out and a colour is chosen)
   photo    picture on the card, for example "/assets/services/video.jpg" from public/assets/services/
            (leave out and our X is drawn) */

export type Tone = "cobalt" | "yellow" | "sky" | "coral" | "navy";
export type Service = { id: string; name: string; short?: string; line: string; includes: string[]; tone?: Tone; photo?: string };

export const services: Service[] = [
  {
    id: "website",
    name: "Websites",
    short: "Websites",
    line: "A fast, good-looking site that turns a visitor into an enquiry.",
    includes: ["Business and landing pages", "Online stores", "WhatsApp and enquiry forms", "Domain and launch support"],
    tone: "cobalt",
  },
  {
    id: "marketing",
    name: "Digital marketing",
    short: "Marketing",
    line: "One plan that connects your site, your ads and your follow-up.",
    includes: ["Lead generation funnels", "Offer and campaign planning", "WhatsApp and email follow-up", "Monthly reporting"],
    tone: "sky",
  },
  {
    id: "seo",
    name: "SEO",
    short: "SEO",
    line: "Show up when buyers are already searching for what you sell.",
    includes: ["Keyword research", "On-page and technical fixes", "Google Business Profile", "Content that answers buyers"],
    tone: "yellow",
  },
  {
    id: "ads",
    name: "Ads",
    short: "Ads",
    line: "Paid campaigns built around enquiries and sales.",
    includes: ["Google Search and Shopping", "Instagram and Facebook", "Ad design and copy", "Testing and budget control"],
    tone: "coral",
  },
  {
    id: "media",
    name: "Media marketing",
    short: "Social media",
    line: "Posts and reels that keep your business in people's minds.",
    includes: ["Content calendar", "Reels and short video", "Post design", "Page and comment management"],
    tone: "navy",
  },
];
