/* ==========================================================
   ALL EDITABLE CONTENT LIVES HERE (names, projects, posts)
   Images: replace files in assets/img/ or change the "img" paths.
   ========================================================== */
const SITE = {
  name: "Artova Studio",
  person: "Alex Morgan",
  title: "Founder & Art Director",
  email: "hello@artovastudio.com",
  social: { linkedin: "#", x: "#", youtube: "#", instagram: "#" },
  clients: ["Lumora", "Northwind", "Kiln&Co", "Paperplane", "Hexa", "Orbitly", "Fable", "Cobalt"],
  tools: ["Figma", "Procreate", "Photoshop", "Illustrator", "Blender", "After Effects"]
};
const IMG = n => `assets/img/art-${String(n).padStart(2, "0")}.svg`;

const PROJECTS = [
  { slug: "canvas-market", title: "Canvas Market", cat: "Web App", year: 2024, client: "Canvas Market Co.", img: 1,
    desc: "An online art marketplace redesigned around discovery and collector confidence.",
    intro: "Canvas Market needed a gallery-grade online store where emerging artists could be found and collectors could buy without second thoughts.",
    blocks: [
      ["Discovery first", "Browsing was rebuilt around mood, medium and palette so visitors find work that feels right within seconds."],
      ["Stories that sell", "Every artwork page pairs high-resolution imagery with the artist's story, scale previews and framing options."],
      ["Checkout confidence", "Fewer decisions per screen, clear shipping and return terms, and a progress indicator that stays visible."],
      ["Fewer doubts", "Support questions about shipping and authenticity dropped after launch thanks to clearer product pages."] ] },
  { slug: "pixel-gallery", title: "Pixel Gallery", cat: "Mobile App", year: 2026, client: "Pixel Gallery", img: 2,
    desc: "A mobile app for browsing, collecting and showing digital art anywhere.",
    intro: "Pixel Gallery lets people carry a personal exhibition in their pocket — browse, save and present digital art in full screen.",
    blocks: [
      ["Thumb-friendly", "All primary actions sit in the reach zone, with gestures for saving and sharing."],
      ["Collections", "Drag-and-drop boards turn favourites into shareable exhibitions."],
      ["Presentation mode", "A distraction-free full-screen viewer with ambient colour taken from the artwork."],
      ["Performance", "Progressive image loading keeps large files smooth on slow connections."] ] },
  { slug: "studio-os", title: "Studio OS", cat: "Web App", year: 2025, client: "Studio OS", img: 3,
    desc: "A dashboard for creative studios to manage briefs, assets and approvals.",
    intro: "Studio OS consolidates scattered briefs, files and feedback loops into one calm workspace for creative teams.",
    blocks: [
      ["One source of truth", "Briefs, moodboards and deliverables share a single timeline."],
      ["Visual approvals", "Pin comments directly on artwork and resolve them in one click."],
      ["Calm interface", "A quiet, low-contrast UI that lets the work stay the loudest thing on screen."],
      ["Adoption", "Teams onboarded in a day thanks to progressive disclosure and templates."] ] },
  { slug: "hue-system", title: "Hue System", cat: "Design System", year: 2025, client: "Hue Labs", img: 4,
    desc: "A multi-brand design system with colour, type and motion tokens.",
    intro: "Hue System gives several product teams one shared language while letting each brand keep its own voice.",
    blocks: [
      ["Tokens", "Colour, spacing and type are defined once and themed per brand."],
      ["Components", "Over 80 accessible components documented with usage and do/don't examples."],
      ["Motion", "A shared easing and duration scale makes every product feel related."],
      ["Governance", "A lightweight contribution flow keeps the system alive."] ] },
  { slug: "muse-ai", title: "Muse AI", cat: "AI Product", year: 2026, client: "Muse", img: 5,
    desc: "An AI creative workspace for generating, comparing and handing off ideas.",
    intro: "Muse helps artists explore directions quickly with AI, compare variations side by side, and hand the winner to production.",
    blocks: [
      ["Explore", "Prompt, remix and branch ideas on an infinite canvas."],
      ["Compare", "Side-by-side variation views with notes and scoring."],
      ["Trust", "Clear provenance labels show what was generated and what was hand-made."],
      ["Handoff", "Export layers, palettes and specs straight to design tools."] ] },
  { slug: "atelier-ops", title: "Atelier Ops", cat: "Web App", year: 2024, client: "Atelier Group", img: 6,
    desc: "A tool for managing commissions, deadlines and client updates for art studios.",
    intro: "Atelier Ops turns commission chaos into a clear pipeline from first enquiry to final delivery.",
    blocks: [
      ["Pipeline view", "A kanban of commissions with stage, value and due dates at a glance."],
      ["Client portal", "Clients follow progress and approve sketches without email threads."],
      ["Invoicing", "Milestone payments are generated automatically at each approval."],
      ["Results", "Late deliveries dropped noticeably in the first quarter."] ] }
];

const POSTS = [
  { slug: "why-constraints-make-better-art", title: "Why constraints make better art", cat: "Design", img: 7, date: "12 Nov 2026",
    excerpt: "How limits in a brief can lead to more focused, memorable work." },
  { slug: "the-power-of-white-space", title: "The power of white space in interfaces", cat: "Design", img: 8, date: "28 Oct 2026",
    excerpt: "How negative space shapes hierarchy, rhythm and trust." },
  { slug: "building-a-design-system", title: "Building a design system from scratch", cat: "Process", img: 9, date: "05 Oct 2026",
    excerpt: "A practical guide to a system that scales with your product." },
  { slug: "typography-and-brand-identity", title: "Typography choices that define a brand", cat: "Branding", img: 10, date: "19 Sep 2026",
    excerpt: "Why the typeface you pick speaks before anyone reads a word." },
  { slug: "concept-to-prototype-in-three-days", title: "From concept to prototype in three days", cat: "Process", img: 11, date: "02 Sep 2026",
    excerpt: "A behind-the-scenes look at rapid prototyping for clients." },
  { slug: "accessible-and-beautiful", title: "Designing for accessibility without compromise", cat: "Inspiration", img: 12, date: "14 Aug 2026",
    excerpt: "Strategies for inclusive design that stays beautiful." }
];

const SERVICES = [
  { t: "Art Direction", d: "Visual language, moodboards and creative direction for your brand or product.", time: "3–5 weeks", img: 5 },
  { t: "UX Design", d: "Research, flows and wireframes that make products simple to use.", time: "2–4 weeks", img: 2 },
  { t: "UI Design", d: "Polished, accessible interfaces with a complete component library.", time: "4–8 weeks", img: 8 },
  { t: "Illustration", d: "Custom artwork, icons and motion assets that make your brand unique.", time: "2–3 weeks", img: 10 }
];
const STEPS = [
  ["Research", "Understand the audience and the problem before sketching solutions.", 3],
  ["Design", "Shape clear, considered experiences and artwork with fast iterations.", 6],
  ["Develop", "Build with craft and precision, in close step with your engineers.", 9],
  ["Handoff", "Deliver tidy files, specs and guidelines ready for launch.", 12]
];
const EXPERIENCE = [
  ["Studio Nine", "Senior Art Director", "2022 – 2025"],
  ["Pixel & Co", "Product Designer", "2020 – 2022"],
  ["Brightside", "UI/UX Designer", "2018 – 2020"],
  ["Inkwell", "Illustrator", "2016 – 2018"],
  ["Freelance", "Junior Designer", "2014 – 2016"]
];
