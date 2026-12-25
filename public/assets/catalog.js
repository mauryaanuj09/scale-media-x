/* THE TEMPLATES LIST. The homepage carousel, the demo form and the demo pages all read it.
   To add one, run:  npm run add-template -- travel "Travel"
   It creates the design folder, adds a line here and takes the pictures. See README.md.

   id     name of its folder in assets/designs/
   title  name visitors see
   home   position in the homepage carousel (leave out to keep it off the homepage)
   small  true for the four short templates that live in templates.js, not in a folder
   words  what a visitor may type for this industry. A trailing * matches any ending: tile* matches tile and tiles.
          When two industries fit equally well, the one higher in this list wins. */
(() => {
  const templates = [
    { id: "healthcare", title: "Healthcare", home: 3,
      words: "hospital*, clinic*, doctor*, dr, dental, dentist*, medic*, health*, pharma*, chemist*, diagnostic*, patholog*, lab tests, physio*, ayurved*, homeopath*, eye care, nursing home, surgery, maternity, dawa, aushadhi, arogya, chikitsa, veterinar*, vet" },
    { id: "solar", title: "Solar & Energy", home: 6,
      words: "solar, surya, suraj power, renewable*, rooftop solar, solar panel*, inverter*, wind energy, green energy, solar water" },
    { id: "ev", title: "Electric Vehicles", home: 8,
      words: "ev, e-bike*, ebike*, e-scooter*, electric scooter*, electric vehicle*, electric bike*, e-rickshaw*, erickshaw*, battery swap*, ev charging, charging station*, lithium batter*, electric car*" },
    { id: "education", title: "Education", home: 4,
      words: "school*, college*, universit*, institute*, academy, coaching, classes, tuition*, tutor*, vidya*, shiksha*, gurukul, education*, edtech, course*, neet, jee, upsc, ielts, play school, preschool*, kids school, training institute, library, pathshala, computer centre" },
    { id: "finance", title: "Finance", home: 9,
      words: "finance*, loan*, insurance, invest*, nbfc, fintech, mutual fund*, wealth, capital, credit, bank*, accountant*, chartered accountant*, tax, gst, bima, emi, stock broker*, accounting, financial" },
    { id: "ai", title: "IT & AI", home: 7,
      words: "ai, software*, saas, it, it services, it solutions, tech, technolog*, app development, web development, automation*, cloud, cyber*, data, digital, infotech, systems, chatbot*, computer*, website*" },
    { id: "fmcg", title: "FMCG & Food", home: 2,
      words: "masala*, spice*, namkeen, ghee, dairy, milk, doodh, atta, flour, oil mill, edible oil, pickle*, achar, papad, snack*, food product*, foods, fmcg, tea, chai patti, packaged food*, cattle feed, pashu aahar, feed*, rice, dal, pulses, dry fruit*, sweet*, mithai, honey, juice*, beverage*, agro, grocery, kirana, biscuit*, water bottle*, detergent*, soap*" },
    { id: "manufacturing", title: "Manufacturing", home: 1,
      words: "manufactur*, factory, industr*, engineering, steel, valve*, pump*, machine*, machinery, fabricat*, casting*, tool*, hardware, plastic*, packaging, polymer*, pipe*, bearing*, cement, tile*, furniture, wire*, cable*, chemical*, textile mill*, exporter*, bricks, marble, granite, paint*, traders, enterprises, supplier*, wholesale*, distributor*" },
    { id: "ecommerce", title: "E-commerce & Fashion", home: 5,
      words: "fashion, boutique, saree*, sari, clothing, clothes, garment*, kurti*, kurta*, lehenga*, jewel*, footwear, shoe*, bag*, cosmetic*, toy*, gift*, online store, online shop, shop, store, mart, e-commerce, ecommerce, d2c, electronics, mobile cover*, phone cover*, perfume*, watch*, handicraft*, collection*, home decor, textile*, vastra*, apparel, optical*" },
    { id: "cafe", title: "Cafe & Restaurant", small: true,
      words: "cafe*, restaurant*, dhaba, bakery, bakers, coffee, pizza*, burger*, kitchen, catering, caterer*, bistro, biryani, eatery, food truck, tiffin, hotel*, resort*, bar, ice cream*, cake*, bhojanalaya, momo*, juice bar" },
    { id: "gym", title: "Gym & Fitness", small: true,
      words: "gym*, fitness, yoga, crossfit, workout*, zumba, martial art*, karate, sports club, personal trainer*, aerobic*, bodybuilding, dance" },
    { id: "salon", title: "Salon & Beauty", small: true,
      words: "salon*, saloon*, beauty parlour*, beauty, parlour*, parlor*, spa*, barber*, makeup, hair*, bridal*, nail*, mehndi, tattoo*, unisex, skin care, facial*" },
    { id: "realestate", title: "Real Estate", small: true,
      words: "real estate, realty, property, properties, builder*, developers, construction*, homes, housing, plot*, flat*, apartment*, interior*, architect*, broker*, estate*, infra, rent*, villa*" },
    // New templates are added above this line.
  ];
  const own = templates.filter((t) => !t.small);
  const write = (tag) => document.write(own.map((t) => tag(`assets/designs/${t.id}`)).join(""));

  // styles() and scripts() are called while create.html and demo.html load, so the order of the files stays the same.
  window.CATALOG = {
    templates,
    styles: () => write((dir) => `<link rel="stylesheet" href="${dir}/style.css">`),
    scripts: () => write((dir) => `<script src="${dir}/template.js"><\/script>`),
  };
})();
