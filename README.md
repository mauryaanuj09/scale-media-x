# Scale Media X website

Homepage: React + Tailwind (Vite). Form aur demo pages: plain HTML/JS, `public/` mein. Server functions: `api/`.

## Apne computer par chalana

```
npm install
npm run dev
```

Phir `http://localhost:5173` kholo. `npm test` server functions check karta hai, `npm run build` final files `dist/` mein banata hai.

## Live karne se pehle ye badlo

| Kya | Kahan |
| --- | --- |
| WhatsApp, phone, email, Instagram (brand document se; Instagram abhi khaali) | `public/assets/config.js` |
| Logo | `public/assets/brand.js` aur `public/assets/favicon.svg` |
| Brand ke colours aur font | `src/index.css` (homepage), `public/assets/site.css` (form aur demo page) |
| Services (naam, text, order) | `src/services.ts` |
| Projects page aur "150+" ka number | `src/work.ts`, photos `public/assets/work/` |
| Industries, unka text aur photos | `src/data.ts` |
| Headline aur tagline | `src/sections/Hero.tsx` |
| Contact section ka text | `src/sections/Contact.tsx` |
| Colours aur fonts (homepage) | `src/index.css` |
| Colours (form aur demo pages) | `public/assets/site.css` |
| Logo | `src/components/Logo.tsx`, `public/assets/common.js`, `public/assets/favicon.svg` |
| 9 Figma designs (demo templates) | `public/assets/designs/<industry>/` |
| Chhote templates (cafe, gym, salon, real estate) | `public/assets/templates.js`, `public/assets/templates.css` |
| Templates ki list, aur kaun sa shabd kis industry ko chunta hai | `public/assets/catalog.js` |
| Homepage ka scroll motion | text `src/sections/Hero.tsx`, movement `src/sections/story/engine.ts`, lambai aur size `src/sections/story/story.css` |
| Scroll motion ke cards | `public/assets/cards/`, list `src/data.ts` mein `storyCards` |
| Purana hero (backup) | `old/Hero-before-scroll-story.tsx` |
| Carousel ki template photos | `public/assets/shots/`, form ki chhoti photos `public/assets/thumbs/` |

Photos abhi Unsplash se aati hain. Apni photos milne par `public/assets/` mein daalkar link badal do.

## Nayi service jodna

**Tareeka 1: Claude se karwao.** Likho: "Video Production service add karo. Isme scripting, shooting, editing aur captions milega."

**Tareeka 2: khud karo.**

1. `src/services.ts` kholo.
2. Sabse neeche, `];` se pehle, yeh block paste karke apna text likho:

```ts
  {
    id: "video",
    name: "Video production",
    line: "Short films that show what you do.",
    includes: ["Scripting", "Shooting", "Editing", "Captions"],
  },
```

3. Save karo aur `npm test` chalao.
4. Site live hai toh dobara deploy karo. Save karne se sirf apne computer par badlav dikhta hai. GitHub aur Vercel jude hon toh GitHub par badlav daalte hi live site update ho jaati hai.

`id` har service ka alag hona chahiye. Rang apne aap lagta hai (khud chunna ho toh `tone: "sky"` jaisa likho). Photo na do toh card par hamara X dikhta hai.

**Kitni services theek rahengi:** 8 tak abhi wala design. Usse zyada par cards ka scroll lamba lagega, tab services ko groups mein baanto, jaise Website, Marketing aur Creative. Har service ka alag page abhi nahi hai.

Card, heading ki ginti ("Five services" > "Six services"), chalti patti aur contact form apne aap badal jaate hain. Hatane ke liye block delete karo, order badalne ke liye block upar neeche karo. Card par photo chahiye toh use `public/assets/services/` mein daalo aur `photo: "/assets/services/naam.jpg"` likho.

Hero ka paragraph, "Website, SEO, ads and media, working as one." wali line aur opening film ke blocks likhe hue text hain. Zarurat ho toh `src/sections/Hero.tsx` aur `src/sections/Intro.tsx` mein badlo.

## Naya project jodna

Projects ka page `work.html` hai. Uski list `src/work.ts` mein hai.

1. Client se pehle haan le lo.
2. Project ka chhota naam (`id`) socho, jaise `solarfix`. Photos isi naam se `public/assets/work/` mein daalo:
   - `solarfix-1.webp`, `solarfix-2.webp`: asli kaam (posters, website ke screenshots). 4 tak achhe lagte hain.
   - `solarfix.webp`: homepage ka card, 800 x 600. Har photo 100 KB se kam rakho, warna dheere internet par der se dikhegi. Sirf tab chahiye jab `home: true` ho. Homepage par 3 projects rakho.
   - `solarfix-flyer.webp`: hamara flyer, 4:5. Sirf tab chahiye jab `flyer: true` ho.
3. `src/work.ts` mein ek block copy karke apna text likho:

```ts
  {
    id: "solarfix",
    name: "Client ka naam",
    tags: ["Kya karte hain", "Sheher"],
    done: ["Website management", "Google Ads management"],
    cover: "Homepage card ki photo mein kya dikh raha hai",
    pieces: ["Offer poster", "Home page"],
  },
```

`pieces` mein utne hi naam likho jitni numbered photos hain, usi order mein. Phir `npm test` chalao: koi photo chhoot gayi ho toh naam batata hai. Heading ki ginti ("seven") apne aap badalti hai. Hatane ke liye block delete karo.

## Naya template jodna

```
npm run add-template -- travel "Travel" "travel*, tour*, holiday*"
```

Travel ki jagah apna naam likho. Aakhri hissa woh shabd hain jo us business wale form mein likhenge. Isse:

- `public/assets/designs/travel/` mein ek chalu starter design banta hai
- `public/assets/catalog.js` mein line jud jaati hai, toh homepage carousel, form aur demo pages mein template aa jaata hai
- photos ban jaati hain (computer mein Edge ya Chrome hona chahiye)

Phir `template.js` aur `style.css` mein apna design banao, aur nayi photos lo:

```
npm run pictures -- travel
```

Template hatane ke liye `catalog.js` se uski line aur `public/assets/designs/` se uska folder hatao. Sirf homepage se hatana ho toh line mein se `home` hatao.

Har badlav ke baad `npm test` chalao. Koi file, photo ya shabd chhoot gaya ho toh yeh naam lekar batata hai.

## GitHub Pages (abhi yahan live hai)

`main` branch mein badlav aate hi `.github/workflows/pages.yml` site ko dobara live karta hai (`npm run share` se).

Wahan server nahi hota, isliye contact form aur "I want this website" WhatsApp message kholte hain, email nahi jaata. Bana hua demo sirf usi browser mein khulta hai. Email aur share hone wale demo link ke liye Vercel use karo.

Band karne ke liye: repository > Settings > Pages > Unpublish site.

## Live karna (Vercel)

1. Folder ko GitHub repository mein daalo aur Vercel mein import karo. Framework **Vite** apne aap set hota hai.
2. Vercel project > Storage mein **Upstash Redis** jodo. `KV_REST_API_URL` aur `KV_REST_API_TOKEN` apne aap set ho jaate hain. Demos yahin 7 din rehte hain.
3. [Resend](https://resend.com) par account banao aur API key lo.
4. Vercel project > Settings > Environment Variables:
   - `RESEND_API_KEY`: Resend ki key
   - `LEAD_TO`: jis email par leads chahiye
   - `LEAD_FROM` (optional): jaise `Scale Media X <leads@yourdomain.com>`. Iske liye Resend mein domain verify karna hoga.
5. Redeploy karo, phir contact form aur ek demo banakar email check karo.
6. Project > Settings > Domains mein apna domain jodo.

`LEAD_FROM` ke bina Resend ka test sender use hota hai, jo sirf aapke Resend account wale email par bhejta hai.

## Flow

- Homepage contact form > `POST /api/contact` > email
- `create.html` form > `POST /api/demo` > Redis mein save (7 din) + email > `/demo/business-name-xxxxxx`
- Demo par "I want this website" > `POST /api/interest` > doosra email
- Localhost par server functions nahi chalte: demo usi browser mein save hota hai aur email nahi jaata.

## Licence

`src/components/reactbits/` mein React Bits ke components hain (Copyright David Haz, MIT + Commons Clause, https://github.com/DavidHDev/react-bits). Website mein use kar sakte hain, components ko alag se bech nahi sakte.
