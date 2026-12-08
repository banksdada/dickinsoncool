export const PHONE = "01204 696446";
export const PHONE_HREF = "tel:01204696446";
export const EMAIL = "sales@jdickinson.co.uk";

export const IMAGES = {
  hero: "https://media.base44.com/images/public/6b1831917df35f1fc6f39dc1/17836e3faa6ce17bf4e526d330ffdc39_generated_65b9cfc5.png",
  facility: "https://media.base44.com/images/public/6b1831917df35f1fc6f39dc1/5c3a2afd71a43cc98f339472f9f5c244_generated_9f91ec2f.png",
  team: "https://media.base44.com/images/public/6b1831917df35f1fc6f39dc1/0a594ace3f50e3efe067c389f0010c6d_generated_d12826de.png",
  materials: "https://media.base44.com/images/public/6b1831917df35f1fc6f39dc1/35a7b49d75b2b9a8e3383e88de26a3ef_generated_8ae458f1.png",
};

export const NAV = [
  { label: "Skip Hire", href: "#skips" },
  { label: "Bin Collection", href: "#services" },
  { label: "Direct Tipping", href: "#services" },
  { label: "Pricing & Permits", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export const HERO_USPS = ["Family run business", "Established 1939", "Next day delivery", "Aiming for 0% to landfill"];

export const WASTE_TYPES = ["General Waste", "Green Waste", "Inert Waste"];

export const SKIPS = [
  { id: "2-yard", yards: 2, name: "2-yard mini skip", use: "Small clear-outs and home removals", points: ["Holds around 20-30 bin bags", "Fits on most driveways", "Low sides for easy loading"], tag: "Domestic" },
  { id: "4-yard", yards: 4, name: "4-yard midi skip", use: "Minor home renovations, refits, and refurbs", points: ["Holds around 30-40 bin bags", "Fits on most driveways", "Low sides for easy loading"], tag: "Domestic" },
  { id: "8-yard", yards: 8, name: "8-yard builders skip", use: "Large household clearance and bulky waste", points: ["Holds around 60-80 bin bags/8 tonnes of waste", "Fits on most driveways", "Low sides for easy loading"], tag: "Most popular" },
  { id: "14-yard", yards: 14, name: "14-yard skip", use: "Large building/commercial renovation projects", points: ["Holds around 3 tonnes of bulky, light waste", "Requires site space or a roadside permit", "Walk-in access for loading large items"], tag: "Commercial" },
  { id: "14-yard-lockable", yards: 14, lockable: true, name: "14-yard lockable skip", use: "For secure containment of commercial/confidential waste", points: ["Holds around 3 tonnes of bulky, light waste", "Requires site space or a roadside permit", "Walk-in access + secure, lockable design"], tag: "Commercial" },
  { id: "20-yard-roro", yards: 20, roro: true, name: "20-yard roll-on roll-off (RoRo) skip", use: "Large, bulky construction/commercial waste", points: ["Holds around 4-5 tonnes of light waste", "Industrial use only", "Walk-in access & designed for easy loading"], tag: "Industrial" },
  { id: "40-yard-roro", yards: 40, roro: true, name: "40-yard roll-on roll-off (RoRo) skip", use: "Maximum waste capacity for industrial/demolition waste", points: ["Up to 8 tonnes of bulky, light industrial waste", "Industrial use only", "Walk-in access & designed for easy loading"], tag: "Industrial" },
];

export const WHY = [
  { title: "Free delivery & collection across Bolton", body: "Your skip hire comes with free delivery and collection, helping you keep costs clear and your project on track." },
  { title: "Expert advice from a local team", body: "Whether you need help choosing a skip size or understanding how permits work, our local team will give you honest, practical guidance before you book." },
  { title: "Fair price guarantee on all skips in Bolton", body: "We keep our prices transparent and competitive. With our fair price guarantee, you’ll always get honest rates for skip hire in Bolton – no surprises, no extra costs." },
  { title: "Next-day delivery skip hire in Bolton", body: "Need your skip fast? We offer next-day delivery across Bolton and surrounding areas, helping you get started right away without delay." },
];

export const STEPS = [
  { title: "Book online or call for a quote", body: "For domestic skip hire, simply book online in minutes. If you need a larger skip or commercial hire, give our Bolton team a quick call for a custom quote." },
  { title: "Choose your delivery date & pay", body: "Online bookings let you pick your delivery date and pay securely on our website. If you’ve called for a quote, we’ll confirm all details and take payment over the phone." },
  { title: "We deliver & collect your skip", body: "Our team will deliver your skip on time and ready to use, then collect it when the hire period finishes – simple, reliable, and completely hassle-free." },
];

export const SERVICES = [
  { id: "skip", service: "Skip hire", title: "Skip hire (Domestic & Commercial)", body: "Need reliable skip hire in Bolton? Domestic and commercial skips help with a range of waste removal needs, including house clutter, renovation waste, and bulky office rubbish." },
  { id: "roro", service: "Skip hire", title: "Roll-On Roll-Off (RoRo) skip hire", body: "RoRo skip hire in Bolton is best for managing large volumes of construction waste like timber, metal, and debris. Flexible hire periods and quick turnaround times mean your site stays clean and compliant – with all waste sorted and recycled where possible." },
  { id: "bin", service: "Bin collection", title: "Commercial bin collection", body: "Tackle your business waste with commercial bin collection across Greater Manchester. Flexible collection schedules and a range of bin sizes let you remove your waste either weekly, fortnightly, or more frequently. Ideal for offices, restaurants, and shops that need reliable waste collection throughout the month." },
  { id: "tipping", service: "Direct tipping", title: "On-site tipping and waste disposal", body: "On-site tipping and disposal services in Bolton make it easy to drop off any waste yourself. Commercial customers with a waste carriers’ licence can bring waste directly to our fully licensed recycling facility for hassle-free disposal. All materials are processed responsibly, in line with our ‘0% to landfill’ goal." },
];

export const ENV_STATS = [
  { value: "0%", label: "Aiming for 0% to landfill", body: "We are always actively working towards achieving our aim of 0% of our waste ending up in landfill." },
  { value: "1,022", label: "Tonnes diverted", body: "That’s a huge 1,022 tonnes less waste ending up in landfill every year thanks to our customers." },
  { value: "546", label: "Kilowatt-hours saved", body: "Our recycling centre saves energy, reduces greenhouse gas emissions and cares for the planet." },
];

export const REVIEWS = [
  { name: "Harold S", text: "They supply 2 of our businesses with General Waste Bins plus Glass Recycling bins. Pleasure to deal with, flexible service, always collect same day on time every week. Rapid response when needed and even carried out additional emergency collections on request. Highly recommended." },
  { name: "Chris B", text: "Perfect service! Price and speed to drop the skip was the best I found. Lucy was superb to deal with and communicated at every stage. Payment and booking was easy and the collection happened exactly as promised! I would highly recommend these guys for Skip hire!!!" },
  { name: "Kathy Y", text: "We receive fantastic service from these guys, very competitively priced & extremely reliable. They have never let us down. Nicola is always on hand if we have any queries & looks after our account perfectly." },
  { name: "Kathryn A", text: "Thank you for your wonderful customer service and your top class collection service. Since moving to your Company my life has become so much easier. You do exactly what you said you would and that’s refreshing." },
];

export const AREAS = [
  { name: "Bolton", body: "If you’re in Bolton, skip hire doesn’t have to be a hassle. We make the entire process as straightforward and affordable as possible." },
  { name: "Manchester", body: "Looking for dependable skip hire in Manchester? J Dickinson & Sons delivers skips for projects of all sizes across the city." },
  { name: "Middleton", body: "Hiring a skip in Middleton is easy with our range of competitively priced options and quick delivery times." },
  { name: "Preston", body: "We’ve been providing affordable skips to residents and businesses in Preston for over 80 years. Call us for the best rates." },
  { name: "Chorley", body: "Need a skip in Chorley? We offer fast delivery on both domestic and commercial skips for all local projects." },
  { name: "Wigan", body: "No matter the size of your job, our Wigan skip hire offers a range of options to suit every budget and requirement." },
  { name: "Leigh", body: "Skip hire in Leigh couldn’t be easier. Order online, and we’ll deliver your skip as soon as the next day." },
  { name: "Westhoughton", body: "For efficient skip hire in Westhoughton, trust our team to provide the best prices and customer service around." },
  { name: "Bury", body: "Whether it’s a small job or large project, we offer reliable skip hire across Bury with options for every need." },
  { name: "Atherton", body: "With over 80 years of experience, J Dickinson & Sons is the trusted choice for skip hire in Atherton." },
  { name: "Horwich", body: "We’re ideally placed to provide quick, efficient skip delivery right to your door in Horwich." },
  { name: "Radcliffe", body: "Our skip hire services in Radcliffe make waste disposal easy, with a range of skip sizes delivered at competitive rates." },
];

export const FAQS = [
  { q: "How much is it to hire a skip in Bolton?", a: ["The cost of hiring a skip in Bolton depends on a number of different things, though generally, prices start at around £180. The final cost will vary depending on: skip size, hire length and permits (if needed)."] },
  { q: "What can I put in a hired skip?", a: ["You can place most non-hazardous waste in a hired skip. This includes household rubbish, furniture, wood, metal, plastic, garden waste, soil, and construction debris such as bricks or tiles. Hazardous materials – like asbestos, batteries, gas cylinders, paint, and chemicals – must be disposed of separately through specialist services."] },
  { q: "How long can I hire a skip for in Bolton?", a: ["Skip hire periods are usually 14 days for domestic customers and 5 weeks for commercial customers. Extensions can be arranged if you need your skip for any longer. When you book your skip, you can set the collection date that works best for you."] },
  { q: "Do you recycle the waste?", a: ["Yes, we aim to recycle 100% of the waste we collect at our licensed Bolton recycling centre, helping you dispose of your waste more sustainably."] },
  { q: "Do I need a permit for my skip hire?", a: ["A skip permit is required if the skip is placed on a public road, pavement, or highway. Permits are issued by your local council and typically last one to two weeks. You won’t need a permit if the skip is placed on private land, such as a driveway or building site. If you do need one, we can arrange everything for you and include the price in your final quote."] },
  { q: "How does J Dickinson compare to competitors?", a: ["As one of Bolton’s most established skip hire companies, J Dickinson combines decades of local expertise with full in-house recycling operations. Our 0% to landfill target, next-day delivery, and clear, upfront pricing make us the go-to choice for waste management and skip hire in Bolton and Greater Manchester."] },
  { q: "Which skip sizes are available?", a: ["We offer a full range of skips to suit every type of job: 2-yard mini skip for small household or garden clearances; 4-yard midi skip for medium home projects or light renovation work; 8-yard builders skip for building, renovation, and bulky mixed waste; 14-yard skip for larger domestic jobs or light commercial use; 14-yard lockable skip for confidential or high-value waste; 20-yard and 40-yard RoRo skips for heavy commercial, construction and large-scale industrial clearances.", "Each skip comes with quick delivery, flexible hire periods, and responsible waste recycling."] },
  { q: "What can't I put in a skip?", a: ["Prohibited items include hazardous materials such as asbestos, plasterboard, tyres, electrical appliances, batteries, paint, gas cylinders, and medical waste. Old furniture and mattresses will also need a specialist removal. Always check your hire agreement to avoid extra fees or rejected collections."] },
  { q: "What happens if I overfill my skip?", a: ["Overfilled skips are a safety hazard and may not be collected. Waste should not exceed the top edge of the skip. If it does, you may be asked to remove excess material or incur an additional charge for safe handling. Always choose a skip size with extra capacity if you’re unsure."] },
  { q: "Can I cancel or change my skip hire booking in Bolton?", a: ["Yes, you can change your booking, but try to let us know as soon as possible – if you leave it too late, you may still be charged for handling and permit costs. The same applies for cancellations."] },
  { q: "Are there weekend or same-day skip deliveries in Bolton?", a: ["Subject to availability, J Dickinson & Sons offers same-day delivery and weekend drop-offs. Early booking is recommended, particularly during busy renovation periods."] },
  { q: "How do I apply for a skip permit in Bolton?", a: ["Most customers don’t need to apply themselves. J Dickinson & Sons arranges road permits directly with Bolton Council as part of your booking.", "If you choose to apply independently, this must be done through Bolton Council’s website and is subject to time limits and fees. Permits are issued for a fixed period, so it’s important to plan your hire dates accurately."] },
  { q: "How do I order a skip in Bolton?", a: ["Simply choose the size you need, where and when you’d like it delivered, and whether you’ll require a permit – we’ll take care of the rest.", "You can book online or by phone, with same-day or next-day delivery available across Bolton, Greater Manchester, and Lancashire. Our 24/7 online booking system offers flexible payment options, including Klarna, so you can spread the cost of your skip hire."] },
  { q: "Why choose J Dickinson & Sons for skip hire in Bolton?", a: ["85+ years of local heritage · Family-run, fourth-generation business · Fully licensed and ISO accredited · Own managed fleet · In-house recycling facility in Bolton · Permit management included · 4.6-star Google rating.", "We combine traditional reliability with modern environmental standards, delivering dependable and compliant waste solutions across Bolton and the Northwest."] },
  { q: "Do skip hire companies in Bolton recycle?", a: ["We can’t speak for every skip hire company, but we’re dedicated to helping customers while making Bolton a greener place to live. Our 17-acre on-site facility sorts and recycles materials, so every skip we collect goes through our advanced picking system to separate out recyclables."] },
  { q: "How long can a skip stay on the road in Bolton?", a: ["Road permits typically allow placement for 7 to 14 days, depending on council approval. Extensions require renewal and additional fees. J Dickinson & Sons manages this process if needed."] },
];

export const SERVICE_OPTIONS = ["Skip hire", "Bin collection", "Recycling", "Direct tipping", "Other"];