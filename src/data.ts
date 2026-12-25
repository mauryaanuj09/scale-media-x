/* Homepage lists. Services are in services.ts, templates in public/assets/catalog.js, contact details in public/assets/config.js. */

const photo = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

/* Cards in the scroll story: pictures in public/assets/cards/. The first six open the page. Keep twelve. */
export const storyCards = ["solar", "ecommerce", "manufacturing", "fmcg", "healthcare", "education", "ecommerce-2", "ev", "finance", "education-2", "ai", "solar-1"];

export type Industry = { name: string; who: string; deliver: string; photo: string };

/* From the client's industry sheet, in priority order. */
export const industries: Industry[] = [
  { name: "Manufacturing", who: "Factories, manufacturers, industrial suppliers", deliver: "Dealer and distributor acquisition", photo: photo("1504328345606-18bbc8c9d7d1") },
  { name: "FMCG and food", who: "Food brands, spices, dairy, packaged foods", deliver: "Dealer registration and distribution funnel", photo: photo("1596040033229-a9821ebd058d") },
  { name: "Healthcare and pharma", who: "Hospitals, clinics, pharma, diagnostics", deliver: "Patient acquisition funnel", photo: photo("1576091160399-112ba8d25d1d") },
  { name: "Education and EdTech", who: "Coaching, schools, universities, online courses", deliver: "Admission and enrolment funnel", photo: photo("1524178232363-1fb2b075b655") },
  { name: "Automobile", who: "Showrooms, dealers, service centres", deliver: "Test drive and sales leads", photo: photo("1494976388531-d1058494cdd8") },
  { name: "E-commerce and D2C", who: "Online stores, fashion, beauty, consumer brands", deliver: "Product sales funnel", photo: photo("1441986300917-64674bd600d8") },
  { name: "Solar and renewables", who: "Solar companies, EV charging, energy solutions", deliver: "Customer enquiry and booking funnel", photo: photo("1509391366360-2e959784a276") },
  { name: "Hospitality", who: "Hotels, resorts, restaurants", deliver: "Bookings and reservations", photo: photo("1566073771259-6a8506099945") },
  { name: "Professional services", who: "Consultants, agencies, law and accounting firms", deliver: "Client acquisition", photo: photo("1521737604893-d14cc237f11d") },
  { name: "IT and AI", who: "AI companies, SaaS, software, IT firms", deliver: "B2B lead generation funnel", photo: photo("1518770660439-4636190af475") },
  { name: "Electric vehicles", who: "EV manufacturers, dealers, battery companies", deliver: "Test drive and dealer funnel", photo: photo("1593941707882-a5bba14938c7") },
  { name: "Finance and FinTech", who: "NBFC, insurance, financial services, FinTech", deliver: "Customer acquisition funnel", photo: photo("1554224155-6726b3ff858f") },
];

/* The six parts of our system, from the brand document. */
export const system: { name: string; text: string; color: "yellow" | "sky" | "paper" | "coral" }[] = [
  { name: "Lead Generation", text: "Ads, search and posts that reach people who need what you sell.", color: "yellow" },
  { name: "Smart Website", text: "A website that answers questions and asks for the enquiry.", color: "sky" },
  { name: "Conversion Optimization", text: "Small changes that help more visitors get in touch.", color: "paper" },
  { name: "Smart Automation", text: "Replies and follow-ups that go out on their own.", color: "coral" },
  { name: "Sales Analytics", text: "See which ad or page each enquiry came from.", color: "paper" },
  { name: "Customer Retention", text: "Reminders and offers that bring customers back.", color: "yellow" },
];

/* Designs in the homepage carousel. The list is in public/assets/catalog.js. */
type Template = { id: string; title: string; home?: number };
export const demos = (window as unknown as { CATALOG: { templates: Template[] } }).CATALOG.templates.filter((t) => t.home).sort((a, b) => a.home! - b.home!);

type Config = { preview?: boolean; contact: { whatsapp: string; phoneLabel: string; email: string; instagram: string } };
/* preview is true only in the copy made by "npm run share": forms do not send anything there. */
export const { contact, preview = false } = (window as unknown as { SCALEX: Config }).SCALEX;
export const whatsapp = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
