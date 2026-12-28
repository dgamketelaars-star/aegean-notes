import santorini from "@/assets/santorini-oia.jpg";
import alley from "@/assets/bougainvillea-alley.jpg";
import windmill from "@/assets/windmill-sunset.jpg";
import navagio from "@/assets/navagio-beach.jpg";
import harbour from "@/assets/harbour-boats.jpg";
import parthenon from "@/assets/parthenon.jpg";
import table from "@/assets/seaside-table.jpg";

export const SITE_NAME = "Aegean Notes";
export const AUTHOR = "Elena";

export type CategorySlug = "island-life" | "culture" | "food-drink" | "practical";

export const categories: Record<CategorySlug, { name: string; description: string }> = {
  "island-life": {
    name: "Island Life",
    description: "Ferries, quiet coves and the slow rhythm of the Greek islands, from someone who stayed.",
  },
  culture: {
    name: "Culture",
    description: "Old stones, living traditions and the everyday customs that make Greece feel like home.",
  },
  "food-drink": {
    name: "Food & Drink",
    description: "Long lunches, strong coffee and the simple, ingredient-first cooking of the Greek table.",
  },
  practical: {
    name: "Practical",
    description: "Visas, leases, ferries and budgets: the useful stuff about living and travelling in Greece.",
  },
};

export const categoryOrder = Object.keys(categories) as CategorySlug[];

interface PostSource {
  slug: string;
  title: string;
  category: CategorySlug;
  date: string; // ISO yyyy-mm-dd
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string;
}

export interface Post extends PostSource {
  readMinutes: number;
  headings: { id: string; text: string }[];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Adds ids to <h2> headings and collects them for the table of contents. */
const prepare = (p: PostSource): Post => {
  const headings: Post["headings"] = [];
  const body = p.body.replace(/<h2>(.*?)<\/h2>/g, (_, text: string) => {
    const id = slugify(text);
    headings.push({ id, text });
    return `<h2 id="${id}">${text}</h2>`;
  });
  const words = p.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return { ...p, body, headings, readMinutes: Math.max(2, Math.round(words / 200)) };
};

const sources: PostSource[] = [
  {
    slug: "why-santorini-stole-my-heart",
    title: "Why Santorini stole my heart, and why I never left",
    category: "island-life",
    date: "2026-12-12",
    excerpt:
      "From the blue domes to hidden cave houses: what it is really like to call the world’s most photographed island home.",
    image: santorini,
    imageAlt: "White houses and blue-domed churches on the Santorini caldera at sunset",
    body: `
<p>I first arrived in Santorini on a ferry from Athens, not knowing that this volcanic island would become my home. The moment I saw the whitewashed buildings cascading down the caldera cliffs, bathed in golden afternoon light, something shifted inside me.</p>
<p>That was three years ago. What started as a two-week holiday turned into the most transformative chapter of my life. Here is the story of how Santorini became home.</p>
<h2>The first week: tourist eyes</h2>
<p>Like every visitor, I spent my first days doing the classics: watching the sunset from Oia, swimming at Red Beach, eating tomato keftedes at a cliffside taverna. Santorini is stunningly photogenic, and I understood why so many people come here every summer.</p>
<p>But it was the quiet moments that captivated me most: a morning coffee overlooking the caldera with nothing but church bells and distant waves. The light here is unlike anywhere else, a product of the volcanic landscape and the clear Aegean air.</p>
<h2>Beyond the postcard</h2>
<p>The Santorini most visitors see, with Oia’s blue domes, luxury hotels and infinity pools, is only a fraction of the island. The real Santorini lives in inland villages like Pyrgos and Megalochori, where older women sit on doorsteps crocheting and cats nap in the shade of grapevines.</p>
<ul>
<li><strong>Pyrgos:</strong> a medieval hilltop village with panoramic views and few crowds</li>
<li><strong>Emporio:</strong> a labyrinthine castle village designed to confuse pirates</li>
<li><strong>Akrotiri:</strong> the “Pompeii of the Aegean”, a Bronze Age town preserved in volcanic ash</li>
<li><strong>Vlychada:</strong> an otherworldly beach with lunar-like cliff formations</li>
</ul>
<h2>Making it home</h2>
<p>The decision to stay wasn’t dramatic; it was gradual. I found a small apartment in Fira with a terrace facing the sea. I started learning Greek. I discovered winter Santorini, when the island empties and shows its true character.</p>
<p>Winter here is mild by European standards. The landscape turns green, wildflowers bloom on the caldera, and you can walk the famous path from Fira to Oia almost alone. The local community, hidden behind the summer trade, emerges: fishermen, farmers tending ancient vines, artisans keeping old crafts alive.</p>
<h2>The challenges</h2>
<p>Living on Santorini isn’t all sunsets and swimming. The summer crush can be overwhelming. Everything costs more than on the mainland. The wind can be relentless, and the lack of trees means little shade. Healthcare is limited, and reaching Athens takes a flight or a long ferry.</p>
<p>But these are the price of admission to one of the most extraordinary places on Earth. Every morning I wake up to a view that many people save for years to see for a single week.</p>
<h2>The wine</h2>
<p>One of the greatest surprises of living here is the wine. Santorini’s volcanic soil and old grape varieties produce some of Greece’s finest whites. Assyrtiko, grown in basket-shaped vines called <em>kouloura</em>, makes crisp, mineral wines that hold their own anywhere. A tasting with a caldera view has become my favourite way to spend a weekend afternoon, and the perfect excuse to bring visiting friends.</p>
<h2>Would I recommend it?</h2>
<p>Living here takes a certain temperament: comfort with winter quiet, with summer intensity, and with island pace. But if you want a life shaped by the sea and the seasons, there is no place quite like it. Three years in, Santorini is where I learned that the best things, a sunset, a glass of local wine, a chat with a neighbour, can’t be rushed.</p>`,
  },
  {
    slug: "greek-coffee-culture",
    title: "Greek coffee culture is a ritual, not a habit",
    category: "food-drink",
    date: "2026-12-03",
    excerpt: "From the briki to the freddo espresso: why a single coffee in Greece can last the whole afternoon.",
    image: alley,
    imageAlt: "Café tables along a narrow whitewashed lane under bright pink bougainvillea",
    body: `
<p>The first time a Greek friend invited me “for a coffee”, I assumed we would be done in twenty minutes. Three hours later we were still at the same table, the ice in my glass long melted. That afternoon taught me that coffee here is less a drink than an excuse to sit together.</p>
<h2>Three coffees to know</h2>
<ul>
<li><strong>Greek coffee (ellinikós):</strong> finely ground, brewed in a small long-handled pot called a <em>bríki</em> and served with its grounds settling at the bottom. Order it <em>skétos</em> (no sugar), <em>métrios</em> (medium) or <em>glykós</em> (sweet).</li>
<li><strong>Frappé:</strong> instant coffee shaken into a thick foam over ice. It was invented in Thessaloniki in the 1950s and still has loyal fans.</li>
<li><strong>Freddo espresso and freddo cappuccino:</strong> the modern summer default. Espresso blended with ice, the cappuccino topped with cold milk foam.</li>
</ul>
<h2>The kafeneío</h2>
<p>Every village has at least one <em>kafeneío</em>, a simple coffee house where older men play cards and backgammon and argue about politics. Visitors are welcome, but the pace is set by the regulars. Nobody will rush you, and nobody will bring the bill until you ask for it.</p>
<h2>How to drink coffee like a local</h2>
<p>Don’t take it to go unless you really must. Choose a seat with a view of the street, order a glass of water alongside, and let the afternoon stretch. If someone you’ve just met offers to pay, accept graciously; next time it’s your turn.</p>
<p>Greek coffee, by the way, is not for gulping. Wait a minute for the grounds to settle and stop sipping before you reach them. Some grandmothers will offer to read your fortune in what’s left.</p>`,
  },
  {
    slug: "acropolis-at-dawn",
    title: "The Acropolis at dawn: beating the crowds",
    category: "culture",
    date: "2026-11-21",
    excerpt: "Why the first entry of the morning is the best way to experience Athens’ crown jewel, and how to plan it.",
    image: parthenon,
    imageAlt: "The columns of the Parthenon against a clear blue sky",
    body: `
<p>I have visited the Acropolis more times than I can count, and the best visit was the earliest. Arriving at opening time, I had the marble steps of the Propylaia almost to myself, and the Parthenon glowed honey-coloured in the low sun.</p>
<h2>Why go early</h2>
<p>By mid-morning in summer the hill is busy and the heat bounces off the white stone. There is little shade at the top. An early visit means cooler air, softer light for photos and room to actually look at the buildings.</p>
<h2>How to plan it</h2>
<ul>
<li><strong>Book a timed ticket online</strong> and choose the first slot of the day.</li>
<li><strong>Bring water and a hat</strong>, even early; there is almost no shade.</li>
<li><strong>Wear shoes with grip.</strong> The marble is polished smooth by millions of feet.</li>
<li><strong>Check the opening hours before you go.</strong> They change with the seasons and can shift in extreme heat.</li>
</ul>
<h2>After the hill</h2>
<p>Walk down through the quiet lanes of Anafiotika, a pocket of Cycladic-style houses tucked under the Acropolis. Then visit the Acropolis Museum, where the glass floors show excavations beneath your feet and the top gallery lines up with the Parthenon itself.</p>
<p>In the evening, climb the Areopagus, the rocky outcrop just below the entrance, for a free view of the Acropolis lit up against the night sky. It’s where many Athenians bring visiting friends, and it never gets old.</p>`,
  },
  {
    slug: "moving-to-greece-expat-guide",
    title: "Moving to Greece: what I wish I’d known",
    category: "practical",
    date: "2026-11-09",
    excerpt: "Tax numbers, residence, healthcare and banking: the paperwork side of a Greek life, in the order you’ll need it.",
    image: windmill,
    imageAlt: "A traditional windmill silhouetted against a deep orange sunset over the sea",
    body: `
<p>Nobody moves to Greece for the paperwork. But getting a few things in order early made my first year far less stressful. This is what I learned, in roughly the order you’ll need it. Rules change, so always check the official sources for your own situation.</p>
<h2>First: your tax number</h2>
<p>Almost everything in Greece starts with an <strong>AFM</strong>, the tax identification number. You need it to sign a lease, open a bank account, set up a phone contract or buy a car. Get it first; everything else becomes easier.</p>
<h2>Residence</h2>
<p>If you are an EU citizen, you can live in Greece and register your residence once you settle. If you are not, you’ll need a visa or residence permit that matches your situation, such as work, study, family or remote work. Greece offers a digital nomad visa for people employed by companies abroad. Start this process well before you move.</p>
<h2>Healthcare</h2>
<p>Once you work or pay contributions here, you receive an <strong>AMKA</strong>, the social security number that gives access to the public health system. Many expats also take private insurance for shorter waiting times, especially on the islands, where facilities are limited.</p>
<h2>Banking and everyday life</h2>
<ul>
<li><strong>Bank account:</strong> bring your passport, AFM and proof of address.</li>
<li><strong>Phone:</strong> a local number makes deliveries, appointments and banking apps much simpler.</li>
<li><strong>Language:</strong> official offices increasingly work online, but a little Greek goes a long way at the counter.</li>
</ul>
<p>My biggest tip has nothing to do with forms: be patient, be polite and bring every document you might need, plus copies. A friendly “kaliméra” at the start of an appointment helps more than you’d think.</p>`,
  },
  {
    slug: "hydra-car-free-island",
    title: "Hydra, the island without cars",
    category: "island-life",
    date: "2026-10-27",
    excerpt: "Donkeys, water taxis and a horseshoe harbour: a weekend on the island where the loudest sound is the sea.",
    image: harbour,
    imageAlt: "Colourful wooden fishing boats moored in a harbour lined with white houses and cafés",
    body: `
<p>The first thing you notice on Hydra is what’s missing. There are no cars or scooters on the island. Luggage travels by donkey, people travel on foot or by water taxi, and the loudest sound in the harbour is the clink of coffee cups.</p>
<h2>Getting there</h2>
<p>Hydra lies in the Saronic Gulf, a short ferry ride from Piraeus, which makes it one of the easiest island escapes from Athens. Fast boats take around two hours. Book ahead on summer weekends, when Athenians have the same idea.</p>
<h2>What to do</h2>
<ul>
<li><strong>Walk the coastal path</strong> west to Kamini and Vlychos, small fishing villages with tavernas on the water.</li>
<li><strong>Swim off the rocks.</strong> Hydra has few sandy beaches, but the water is deep, clear and perfect for jumping in.</li>
<li><strong>Climb to a monastery</strong> above the town early in the day for views over the Peloponnese.</li>
<li><strong>Watch the harbour at dusk,</strong> when the stone mansions turn pink and the day-trippers have left.</li>
</ul>
<h2>Why it stays with you</h2>
<p>Hydra has long attracted painters, writers and musicians, and it’s easy to see why. Without traffic, the island moves at walking pace. Conversations last longer. Evenings feel unhurried. I came for a weekend and went home with the rare feeling of having actually rested.</p>
<p>A practical note: the town is built on steep stone steps. Pack light, wear sturdy sandals and let the donkeys carry the heavy bags.</p>`,
  },
  {
    slug: "learning-greek-my-journey",
    title: "Learning Greek, from zero to conversational",
    category: "culture",
    date: "2026-10-14",
    excerpt: "Tips, resources and embarrassing mistakes from learning Greek as an adult expat.",
    image: table,
    imageAlt: "A seaside table set with grilled fish, Greek salad, bread and olive oil",
    body: `
<p>When I decided to move to Greece, I knew exactly three Greek words: <em>yassas</em>, <em>efcharistó</em> and <em>ouzo</em>. Two years later I can hold a conversation, argue with my landlord about the heating and, most importantly, order food without pointing at the menu.</p>
<p>Greek is not an easy language for English speakers. The alphabet alone is a hurdle, and the grammar is famously complex. But learning it has been one of the most rewarding parts of my life here.</p>
<h2>Start with the alphabet</h2>
<p>The Greek alphabet has 24 letters, some familiar from maths and science (π, Σ, Ω), others completely new. I spent my first month just learning to read signs, menus and bus timetables. The good news: Greek is largely phonetic. Once you know the sounds, you can read almost anything aloud.</p>
<h2>The resources that helped</h2>
<ul>
<li><strong>Language schools:</strong> Athens and Thessaloniki have good courses for foreigners.</li>
<li><strong>Apps:</strong> useful for the basics, but you’ll outgrow them quickly.</li>
<li><strong>Podcasts and video:</strong> slow-Greek channels are great for listening practice.</li>
<li><strong>Local friends:</strong> the best teachers of all. Greeks are delighted when you try.</li>
</ul>
<h2>Embarrassing mistakes</h2>
<p>Every learner has stories. I once confidently ordered “twelve cats” instead of “twelve beers” at a taverna. The waiter still reminds me every time I visit. These moments are humbling, hilarious and, in the end, the best way to learn.</p>
<p>The effort is worth it. Even basic Greek changes your experience of the country, from a visitor passing through to someone who belongs.</p>`,
  },
  {
    slug: "the-ultimate-greek-salad",
    title: "The ultimate Greek salad is simpler than you think",
    category: "food-drink",
    date: "2026-09-30",
    excerpt: "Forget the lettuce: an authentic horiatiki is all about ripe tomatoes, good feta and generous olive oil.",
    image: table,
    imageAlt: "Greek salad with feta, grilled fish and bread on a table overlooking the sea",
    body: `
<p>If one dish defines Greek cooking, it’s the <em>horiatiki</em>, the village salad. Forget the versions served abroad. The real thing has no lettuce, no fancy dressing and no complicated technique. It’s all about the ingredients.</p>
<h2>The rules of horiatiki</h2>
<ul>
<li><strong>Tomatoes:</strong> ripe and sun-grown, cut into rough wedges</li>
<li><strong>Cucumber:</strong> peeled in stripes and cut into chunks, never sliced thin</li>
<li><strong>Red onion:</strong> thin rings</li>
<li><strong>Green pepper:</strong> sweet, not spicy</li>
<li><strong>Kalamata olives:</strong> with their stones in</li>
<li><strong>Feta:</strong> one thick slab on top, not crumbled</li>
<li><strong>Olive oil:</strong> the best you can find, poured generously</li>
<li><strong>Dried oregano:</strong> rubbed between your fingers over the feta</li>
</ul>
<p>That’s it. The tomato juice and olive oil make the dressing. Mop it up with bread; many Greeks will tell you that’s the best part.</p>
<h2>Why it tastes better in Greece</h2>
<p>The secret isn’t technique, it’s produce. Summer tomatoes here are intensely sweet. The olive oil is fresh and peppery. Feta made from sheep’s and goat’s milk has a tangy creaminess that industrial versions can’t match.</p>
<p>Every taverna serves horiatiki, and every Greek grandmother will tell you hers is the best. They’re all right.</p>`,
  },
  {
    slug: "island-hopping-cyclades-budget",
    title: "Island hopping the Cyclades on a budget",
    category: "practical",
    date: "2026-09-16",
    excerpt: "Slow ferries, shoulder season and the islands next door to the famous ones: how to see more for less.",
    image: santorini,
    imageAlt: "Santorini’s caldera cliffs and white villages above a calm evening sea",
    body: `
<p>The Cyclades have a reputation for being expensive, and in August, on the famous islands, they can be. But with a little planning I’ve hopped between islands for a fraction of what I expected.</p>
<h2>Travel in the shoulder season</h2>
<p>Late May, June and September are my favourite months. The sea is warm, ferries run frequently, and rooms cost noticeably less than in peak summer. You also get the islands at a gentler pace.</p>
<h2>Choose your ferries wisely</h2>
<ul>
<li><strong>Conventional ferries</strong> are slower but usually cheaper than high-speed boats, and far more comfortable in rough seas.</li>
<li><strong>Deck tickets</strong> are the cheapest option. Bring a book and find a shady spot on the upper deck.</li>
<li><strong>Plan a loop, not a line.</strong> Neighbouring islands are closely connected; zig-zagging across the Aegean adds cost and time.</li>
</ul>
<h2>Pick the neighbours</h2>
<p>For every famous island there’s a quieter one next door. Instead of only Mykonos, try Tinos or Syros. Pair Santorini with Folegandros or Sifnos. Naxos and Paros are large enough to stay a week, with good bus networks and long sandy beaches.</p>
<h2>Eat like a local</h2>
<p>Skip the harbour-front restaurants with photo menus. Walk two streets inland for a taverna full of locals, order dishes to share, and look out for the bakery: a cheese pie and a coffee make a perfect ferry breakfast.</p>`,
  },
  {
    slug: "wild-swimming-ionian-sea",
    title: "Wild swimming in the Ionian Sea",
    category: "island-life",
    date: "2026-08-29",
    excerpt: "Turquoise coves, white cliffs and water so clear it looks unreal: my favourite swims on Greece’s western coast.",
    image: navagio,
    imageAlt: "A white sand cove with bright turquoise water beneath tall limestone cliffs",
    body: `
<p>The Ionian side of Greece feels different from the Aegean. The hills are greener, the cliffs are white limestone, and the water takes on a turquoise so bright it looks edited. For a swimmer, it’s paradise.</p>
<h2>Where I love to swim</h2>
<ul>
<li><strong>Zakynthos:</strong> the famous Shipwreck Cove is best admired from the cliff-top viewpoint. Access to the beach itself has been restricted at times, so check before you go.</li>
<li><strong>Kefalonia:</strong> long white beaches below dramatic cliffs, and quieter pebble coves reachable on foot.</li>
<li><strong>Paxos and Antipaxos:</strong> tiny islands with some of the clearest water I have ever seen.</li>
<li><strong>Lefkada’s west coast:</strong> wide beaches that face the sunset.</li>
</ul>
<h2>Swim safely</h2>
<p>Wild swimming here is easy to love and easy to underestimate. The western coasts can have strong waves when the wind picks up in the afternoon.</p>
<ul>
<li>Swim early, when the sea is usually calmer.</li>
<li>Check the wind forecast before choosing a beach.</li>
<li>Keep an eye on boats near popular coves and stay close to shore.</li>
<li>Bring water shoes for pebbles and rocks.</li>
</ul>
<h2>Leave it as you found it</h2>
<p>Many of the most beautiful coves have no facilities at all. Take every piece of rubbish home, skip the plastic toys and leave the pebbles where they are. The magic of these places is that they still feel wild.</p>`,
  },
  {
    slug: "panigyri-summer-festivals",
    title: "Panigýri: a night at a village summer festival",
    category: "culture",
    date: "2026-08-12",
    excerpt: "Long tables, live music and dancing until sunrise: the saint’s-day feasts that bring Greek villages to life.",
    image: alley,
    imageAlt: "A cobbled village lane with long tables set beneath pink bougainvillea",
    body: `
<p>If you spend a summer in Greece, sooner or later someone will tell you about a <em>panigýri</em>. Go. These village festivals, held on the feast day of the local church’s saint, are some of the most joyful nights you can have here.</p>
<h2>What happens</h2>
<p>The day often starts with a church service. By evening the village square fills with long tables, grills and wine poured from jugs. A band sets up, usually with violin, lute and clarinet, and the dancing begins. Everyone joins in, from small children to grandparents who know every step.</p>
<h2>The big night: 15 August</h2>
<p>The Feast of the Dormition of the Virgin Mary on 15 August is one of the most important days of the Greek summer. Cities empty as people head to their family villages, and panigýria take place across the country. Ferries and roads are busy, so plan ahead if you’re travelling.</p>
<h2>How to join in</h2>
<ul>
<li><strong>Arrive late.</strong> Things rarely get going before ten, and the best dancing is after midnight.</li>
<li><strong>Share a table.</strong> Strangers will make room and fill your glass.</li>
<li><strong>Join the circle.</strong> Watch the steps for a minute, then take a hand. Nobody minds if you get it wrong.</li>
</ul>
<p>I walked home from my first panigýri as the sky turned pale, still humming a song I didn’t know the words to. It remains one of my favourite nights in Greece.</p>`,
  },
  {
    slug: "greek-taverna-culture",
    title: "Taverna culture: more than just a meal",
    category: "food-drink",
    date: "2026-07-25",
    excerpt: "Order for the table, take your time and never ask for the bill too soon: a guide to dining the Greek way.",
    image: harbour,
    imageAlt: "Fishing boats in a sunny harbour in front of a row of waterfront tavernas",
    body: `
<p>In Greece, dinner isn’t something you squeeze in before the evening starts. Dinner <em>is</em> the evening. A table at a good taverna can easily last three hours, and that’s exactly the point.</p>
<h2>Order for the table</h2>
<p>Greek meals are shared. Instead of one plate each, order a spread of small dishes for everyone: a salad, dips like tzatziki or fava, something fried, something grilled. Add more as the night goes on. Ask what’s fresh today; the best dishes are often not on the menu.</p>
<h2>Don’t rush</h2>
<p>Nobody will hurry you out. The waiter won’t bring the bill until you ask for it, because doing so would be rude. If you’re ready to go, catch their eye and ask for <em>to logariasmó</em>.</p>
<h2>Small customs worth knowing</h2>
<ul>
<li><strong>Bread</strong> usually arrives without asking and may appear on the bill as a small cover charge.</li>
<li><strong>Something sweet on the house</strong> is common at the end of the meal, sometimes with a small glass of raki in Crete.</li>
<li><strong>Splitting the bill</strong> item by item is unusual among Greek friends. People take turns treating each other.</li>
</ul>
<p>Above all, a taverna meal is about company. Turn your phone face down, order another carafe of house wine and let the conversation wander. That’s the Greek way.</p>`,
  },
  {
    slug: "renting-in-athens",
    title: "Renting in Athens: what expats should know",
    category: "practical",
    date: "2026-07-08",
    excerpt: "Neighbourhoods, building fees and the documents you’ll need to find a long-term home in the capital.",
    image: parthenon,
    imageAlt: "The Parthenon’s marble columns seen from the Acropolis hill",
    body: `
<p>Finding my first long-term flat in Athens took longer than I expected and taught me a lot. Here’s what I would tell a friend starting the search.</p>
<h2>Where to look</h2>
<ul>
<li><strong>Koukaki:</strong> leafy streets just below the Acropolis, walkable to the centre and popular with newcomers.</li>
<li><strong>Pangrati:</strong> lively, local and full of cafés and bars, with good access to the centre.</li>
<li><strong>Kypseli:</strong> grand old apartment blocks, a long pedestrian street and a young, creative crowd.</li>
<li><strong>The southern suburbs:</strong> further out, but close to the sea, which matters more than you’d think in July.</li>
</ul>
<h2>What to prepare</h2>
<p>Landlords will usually ask for your AFM (tax number), ID and some proof of income. A deposit, often one or two months’ rent, is standard, and leases commonly run for several years. Read the contract carefully, or ask a Greek-speaking friend to go through it with you.</p>
<h2>Costs beyond the rent</h2>
<p>Ask about <em>koinóchrista</em>, the shared building fees that cover things like cleaning, the lift and, in older blocks, central heating. They can vary a lot between buildings and seasons. Check how the flat is heated and cooled, too: Athens summers are hot, and good air conditioning is not a luxury.</p>
<h2>View in person</h2>
<p>Photos can be generous. Visit at different times of day if you can, listen for street noise, check the water pressure and look at the balcony: in Athens, a good balcony is half your living space for much of the year.</p>`,
  },
];

export const posts: Post[] = sources
  .map(prepare)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postsIn = (category: CategorySlug) => posts.filter((p) => p.category === category);
export const isCategory = (s: string | undefined): s is CategorySlug => !!s && s in categories;

export const formatDate = (iso: string, style: "long" | "short" = "long") =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
    day: style === "long" ? "numeric" : undefined,
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });

export const relatedTo = (post: Post, max = 3) =>
  [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.category !== post.category)].slice(
    0,
    max,
  );
