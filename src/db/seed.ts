import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import "dotenv/config";
import * as schema from "./schema";

// Seed scripts are only run manually (`npm run db:seed`), never imported by
// the app, so failing fast here is correct — but say *why* and how to fix it
// instead of silently connecting to a non-existent local database.
if (!process.env.DATABASE_URL) {
  console.error(
    "DATABASE_URL is required to seed. Copy .env.example to .env.local " +
      "and fill it in (Supabase -> Connect -> Transaction pooler URI), " +
      "then run `npm run db:push` (creates the tables) before seeding."
  );
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const db = drizzle(pool);

async function seed() {
  console.log("Seeding database...");

  // ─── ARTISTS ───
  const artistData = [
    {
      slug: "divine",
      stageName: "DIVINE",
      realName: "Vivian Fernandes",
      aliases: "Vivian Divine",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      activeFrom: "2011",
      languages: "Hindi, English",
      genres: "Hip-Hop, Gully Rap",
      bio: "DIVINE is one of the most prominent figures in Indian Hip-Hop, widely credited as a foundational artist of Mumbai's Gully Rap movement. His music draws from the streets of Mumbai, documenting life in the city's working-class neighborhoods. His track 'Mere Gully Mein' with Naezy became a cultural milestone and helped inspire the Bollywood film Gully Boy (2019).",
      category: "FOUNDATIONAL",
      careerTimeline: JSON.stringify([
        { year: "2011", event: "Early career", description: "Began writing and performing Hip-Hop in Mumbai" },
        { year: "2013", event: "Yeh Mera Bombay", description: "Released early independent track" },
        { year: "2015", event: "Mere Gully Mein", description: "Collaborative track with Naezy becomes a cultural milestone" },
        { year: "2017", event: "Gully Gang", description: "Founded Gully Gang collective and label" },
        { year: "2019", event: "Gully Boy", description: "The Bollywood film partly inspired by his story releases" },
        { year: "2019", event: "Mass Appeal India", description: "Partnership with Mass Appeal" },
        { year: "2020", event: "Punya Paap", description: "Major album release" },
      ]),
      documentationScore: 85,
    },
    {
      slug: "naezy",
      stageName: "Naezy",
      realName: "Naved Shaikh",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      activeFrom: "2014",
      languages: "Hindi, Urdu",
      genres: "Hip-Hop, Gully Rap",
      bio: "Naezy is a pioneering figure in Mumbai's street rap scene. His track 'Aafat!' recorded on an iPad went viral and established him as one of the key voices of the Gully movement. Along with DIVINE, he became one of the primary inspirations for the film Gully Boy.",
      category: "FOUNDATIONAL",
      careerTimeline: JSON.stringify([
        { year: "2014", event: "Aafat!", description: "Viral debut recorded on an iPad" },
        { year: "2015", event: "Mere Gully Mein", description: "Collaboration with DIVINE" },
        { year: "2019", event: "Gully Boy", description: "Bollywood film partly inspired by his life" },
      ]),
      documentationScore: 70,
    },
    {
      slug: "krsna",
      stageName: "KR$NA",
      realName: "Krishna Kaul",
      aliases: "Young Prozpekt, Prozpekt",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2006",
      languages: "Hindi, English",
      genres: "Hip-Hop, Lyrical Rap, Diss",
      bio: "KR$NA is widely regarded as one of the most skilled lyricists in Indian Hip-Hop. Starting his career as Young Prozpekt in the mid-2000s, he was among the earliest Delhi-based rappers to gain recognition. He later co-founded Kalamkaar and became central to DHH's diss culture.",
      category: "FOUNDATIONAL",
      careerTimeline: JSON.stringify([
        { year: "2006", event: "Young Prozpekt", description: "Began rapping under early alias" },
        { year: "2010", event: "Early YouTube", description: "Released tracks on YouTube as one of the early Delhi rappers" },
        { year: "2017", event: "Kalamkaar", description: "Co-founded Kalamkaar label" },
        { year: "2019", event: "Diss era", description: "Major diss tracks and lyrical confrontations" },
        { year: "2021", event: "Still Here", description: "Continued prolific output and collaborations" },
      ]),
      documentationScore: 80,
    },
    {
      slug: "emiway-bantai",
      stageName: "Emiway Bantai",
      realName: "Bilal Shaikh",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      activeFrom: "2013",
      languages: "Hindi",
      genres: "Hip-Hop, Commercial Rap",
      bio: "Emiway Bantai is one of the most commercially successful independent rappers in Indian Hip-Hop history. He built his career entirely through YouTube without any major label backing, eventually founding Bantai Records. His independently released tracks have garnered hundreds of millions of views.",
      category: "MAINSTREAM",
      careerTimeline: JSON.stringify([
        { year: "2013", event: "Early career", description: "Started uploading rap videos to YouTube" },
        { year: "2018", event: "Machayenge", description: "Viral hit establishing mainstream presence" },
        { year: "2019", event: "Bantai Records", description: "Founded independent label" },
      ]),
      documentationScore: 75,
    },
    {
      slug: "seedhe-maut",
      stageName: "Seedhe Maut",
      aliases: "SM",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2017",
      languages: "Hindi, English",
      genres: "Hip-Hop, Experimental Rap",
      bio: "Seedhe Maut is a Hip-Hop duo from New Delhi consisting of Encore ABJ and Calm. Known for their technical lyricism, innovative flows, and experimental production choices, they have become one of the most critically acclaimed acts in Indian Hip-Hop.",
      category: "INNOVATOR",
      careerTimeline: JSON.stringify([
        { year: "2017", event: "Formation", description: "Encore ABJ and Calm form Seedhe Maut" },
        { year: "2019", event: "Bayaan", description: "Debut album release" },
        { year: "2022", event: "Nayaab", description: "Second album, widely acclaimed" },
      ]),
      documentationScore: 72,
    },
    {
      slug: "prabh-deep",
      stageName: "Prabh Deep",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2015",
      languages: "Punjabi, Hindi, English",
      genres: "Hip-Hop, Alternative Hip-Hop, Experimental",
      bio: "Prabh Deep is a critically acclaimed rapper, producer, and artist from New Delhi. Known for his introspective lyricism and willingness to experiment beyond conventional Hip-Hop, he was among the first artists signed to Azadi Records and has been instrumental in shaping Delhi's underground scene.",
      category: "INNOVATOR",
      careerTimeline: JSON.stringify([
        { year: "2015", event: "Early career", description: "Emerged in Delhi's underground scene" },
        { year: "2017", event: "Class-Sikh", description: "Debut album on Azadi Records" },
        { year: "2021", event: "Tabia", description: "Experimental sophomore album" },
      ]),
      documentationScore: 68,
    },
    {
      slug: "raftaar",
      stageName: "Raftaar",
      realName: "Dilin Nair",
      aliases: "Raftaar",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2008",
      languages: "Hindi, Punjabi, English",
      genres: "Hip-Hop, Punjabi Rap, Commercial Rap",
      bio: "Raftaar is one of Indian Hip-Hop's most commercially successful and influential artists. Originally part of the Mafia Mundeer collective alongside Yo Yo Honey Singh and Ikka, he later built an independent career spanning underground credibility and mainstream success.",
      category: "SCENE BUILDER",
      careerTimeline: JSON.stringify([
        { year: "2008", event: "Mafia Mundeer", description: "Part of the influential collective" },
        { year: "2012", event: "Solo career", description: "Launched independent solo career" },
        { year: "2014", event: "Mainstream breakthrough", description: "Multiple commercial hits" },
        { year: "2019", event: "MTV Hustle", description: "Judge on the rap reality show" },
      ]),
      documentationScore: 78,
    },
    {
      slug: "bohemia",
      stageName: "Bohemia",
      realName: "Roger David",
      city: "Karachi / California",
      state: "",
      country: "Pakistan / USA",
      activeFrom: "2002",
      languages: "Punjabi, Hindi, Urdu, English",
      genres: "Hip-Hop, Punjabi Rap",
      bio: "Bohemia is widely credited as one of the earliest Punjabi-language rappers to gain significant recognition. Born in Pakistan and based in the United States, his influence on Punjabi rap and South Asian Hip-Hop has been substantial. His album 'Vich Pardesan De' is often cited as one of the foundational Punjabi rap albums.",
      category: "PIONEER",
      careerTimeline: JSON.stringify([
        { year: "2002", event: "Early releases", description: "Among the first dedicated Punjabi rap releases" },
        { year: "2006", event: "Vich Pardesan De", description: "Landmark Punjabi rap album" },
      ]),
      documentationScore: 55,
    },
    {
      slug: "mc-stan",
      stageName: "MC ST∆N",
      realName: "Altaf Shaikh",
      city: "Pune",
      state: "Maharashtra",
      country: "India",
      activeFrom: "2018",
      languages: "Hindi, Marathi",
      genres: "Hip-Hop, Trap, Drill",
      bio: "MC ST∆N emerged from Pune's underground scene with a distinctive style blending trap, drill, and street narratives. His mixtape Tadipaar became one of the most discussed projects in DHH. He gained massive mainstream visibility after appearing on Bigg Boss 16.",
      category: "NEW GENERATION",
      careerTimeline: JSON.stringify([
        { year: "2018", event: "Early career", description: "Began releasing music from Pune" },
        { year: "2019", event: "Viral tracks", description: "Several tracks gained major traction" },
        { year: "2020", event: "Tadipaar", description: "Critically discussed mixtape release" },
        { year: "2022", event: "Bigg Boss 16", description: "Major mainstream exposure" },
      ]),
      documentationScore: 65,
    },
    {
      slug: "baba-sehgal",
      stageName: "Baba Sehgal",
      realName: "Harjeet Singh Sehgal",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "1991",
      languages: "Hindi, English",
      genres: "Rap, Pop Rap",
      bio: "Baba Sehgal is often cited as one of the earliest known commercial rappers in India. His debut 'Thanda Thanda Paani' (1991) is frequently referenced as a pioneering moment in Indian rap, though the extent of his connection to Hip-Hop culture versus pop novelty is debated among historians.",
      category: "PIONEER",
      careerTimeline: JSON.stringify([
        { year: "1991", event: "Thanda Thanda Paani", description: "One of the earliest known commercial rap releases in India" },
        { year: "1992", event: "Album releases", description: "Continued releasing rap-influenced albums" },
      ]),
      documentationScore: 45,
    },
    {
      slug: "hanumankind",
      stageName: "Hanumankind",
      realName: "Sooraj Cherukat",
      city: "Bangalore",
      state: "Karnataka",
      country: "India",
      activeFrom: "2017",
      languages: "English, Hindi, Malayalam",
      genres: "Hip-Hop, Alternative",
      bio: "Hanumankind is a rapper from Bangalore known for his intense delivery and production-forward approach. His track 'Big Dawgs' achieved massive viral success internationally in 2024, becoming one of the biggest Indian Hip-Hop moments on the global stage.",
      category: "NEW GENERATION",
      careerTimeline: JSON.stringify([
        { year: "2017", event: "Early career", description: "Began releasing music from Bangalore" },
        { year: "2024", event: "Big Dawgs", description: "Massive international viral hit" },
      ]),
      documentationScore: 55,
    },
    {
      slug: "ikka",
      stageName: "Ikka",
      realName: "Ankit Singh Patial",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2008",
      languages: "Hindi, Punjabi",
      genres: "Hip-Hop, Commercial Rap",
      bio: "Ikka is a veteran rapper from Delhi who was part of the Mafia Mundeer collective. He has maintained a long career spanning underground and commercial Hip-Hop, collaborating extensively across the Indian music industry.",
      category: "SCENE BUILDER",
      careerTimeline: JSON.stringify([
        { year: "2008", event: "Mafia Mundeer", description: "Member of the influential collective" },
        { year: "2013", event: "Solo career", description: "Established independent presence" },
      ]),
      documentationScore: 55,
    },
  ];

  for (const a of artistData) {
    await db.insert(schema.artists).values(a as typeof schema.artists.$inferInsert).onConflictDoNothing();
  }

  // ─── SCENES ───
  const sceneData = [
    {
      slug: "mumbai-hip-hop",
      name: "Mumbai Hip-Hop",
      city: "Mumbai",
      state: "Maharashtra",
      region: "West India",
      period: "1990s–Present",
      languages: "Hindi, Marathi, English",
      description: "Mumbai's Hip-Hop scene is one of the most documented and influential in Indian Hip-Hop history. From early underground movements to the globally recognized Gully Rap wave, the city has produced many of DHH's most prominent artists.",
      origin: "Early rap in Mumbai can be traced to the 1990s, with the scene gaining significant momentum in the early 2010s through artists performing and releasing music independently.",
      keyArtists: "DIVINE, Naezy, MC Altaf, D'Evil, Shah Rule, Dopeadelicz",
    },
    {
      slug: "delhi-hip-hop",
      name: "Delhi Hip-Hop",
      city: "New Delhi",
      state: "Delhi",
      region: "North India",
      period: "2000s–Present",
      languages: "Hindi, Punjabi, English",
      description: "Delhi's Hip-Hop scene has been one of the most prolific and technically respected in DHH. The city produced many foundational rappers and continues to be a major hub for both underground and commercial Hip-Hop.",
      origin: "Delhi's rap scene began developing in the mid-2000s through early YouTube and local performances, with the Mafia Mundeer collective being one of the earliest organized groups.",
      keyArtists: "KR$NA, Raftaar, Ikka, Prabh Deep, Seedhe Maut, Karma",
    },
    {
      slug: "punjab-hip-hop",
      name: "Punjab / Punjabi Hip-Hop",
      state: "Punjab",
      region: "North India",
      period: "1990s–Present",
      languages: "Punjabi",
      description: "Punjabi rap has its own deep history, often intersecting with but distinct from Hindi Hip-Hop. From early pioneers like Bohemia to the massive commercial Punjabi music industry, the Punjab scene has been crucial to South Asian rap.",
      origin: "Punjabi rap has roots in diaspora communities in the UK, USA, and Canada, with artists like Bohemia among the earliest dedicated Punjabi rappers.",
      keyArtists: "Bohemia, Sidhu Moose Wala, Karan Aujla, Deep Kalsi",
    },
    {
      slug: "bangalore-hip-hop",
      name: "Bangalore Hip-Hop",
      city: "Bangalore",
      state: "Karnataka",
      region: "South India",
      period: "2010s–Present",
      languages: "English, Kannada, Hindi",
      description: "Bangalore has developed a growing Hip-Hop scene with a distinct character, often leaning towards English-language rap and alternative production styles.",
      origin: "Bangalore's scene grew through local performances and the city's cosmopolitan culture attracting Hip-Hop artists.",
      keyArtists: "Hanumankind, Brodha V, All OK",
    },
    {
      slug: "pune-hip-hop",
      name: "Pune Hip-Hop",
      city: "Pune",
      state: "Maharashtra",
      region: "West India",
      period: "2010s–Present",
      languages: "Marathi, Hindi",
      description: "Pune has emerged as an important secondary Hip-Hop city in Maharashtra, producing artists with distinct styles and contributing to Marathi-language rap.",
      keyArtists: "MC ST∆N",
    },
    {
      slug: "tamil-hip-hop",
      name: "Tamil Hip-Hop",
      state: "Tamil Nadu",
      region: "South India",
      period: "2000s–Present",
      languages: "Tamil",
      description: "Tamil Hip-Hop has developed its own identity, with artists rapping in Tamil about local social issues, caste, and culture. The Casteless Collective represents one of the most politically significant Hip-Hop movements in India.",
      keyArtists: "Arivu, The Casteless Collective, Hiphop Tamizha",
    },
  ];

  for (const s of sceneData) {
    await db.insert(schema.scenes).values(s as typeof schema.scenes.$inferInsert).onConflictDoNothing();
  }

  // ─── MOVEMENTS ───
  const movementData = [
    {
      slug: "gully-movement",
      name: "The Gully Movement",
      period: "2012–2019",
      region: "Mumbai",
      description: "The Gully movement refers to the wave of street-level Hip-Hop that emerged from Mumbai's working-class neighborhoods. Characterized by raw, authentic storytelling about urban poverty, hustle, and street life, it became the most internationally recognized Indian Hip-Hop movement.",
      origin: "The movement is most commonly associated with DIVINE and Naezy, whose collaborative track 'Mere Gully Mein' became its anthem. The term 'Gully' (meaning street/lane) became synonymous with this style.",
      socialContext: "Mumbai's economic inequality, the density of its slum areas, and the aspirations of its working-class youth provided the cultural fuel for this movement.",
      impact: "The Gully movement led to the Bollywood film Gully Boy (2019), brought DHH into mainstream Indian consciousness, and inspired a generation of rappers across India.",
      keyArtists: "DIVINE, Naezy, MC Altaf, D'Evil, Shah Rule",
    },
    {
      slug: "independent-youtube-era",
      name: "Independent YouTube Hip-Hop",
      period: "2010–Present",
      region: "Pan-India",
      description: "The rise of YouTube as a primary distribution platform fundamentally changed Indian Hip-Hop. Artists no longer needed label support to reach audiences, enabling a wave of independent rappers to build careers entirely through online distribution.",
      origin: "As internet access expanded in India, rappers began uploading music directly to YouTube, bypassing traditional music industry gatekeepers.",
      impact: "Created the infrastructure for independent DHH. Artists like Emiway Bantai proved that massive commercial success was possible without major label backing.",
      keyArtists: "Emiway Bantai, KR$NA, DIVINE, Naezy",
    },
    {
      slug: "mtv-hustle-era",
      name: "MTV Hustle & Mainstream Recognition",
      period: "2019–Present",
      region: "Pan-India",
      description: "MTV Hustle, India's first rap/Hip-Hop reality show, marked a significant moment in the mainstreaming of Indian Hip-Hop. While debated within the community, it brought unprecedented visibility to DHH.",
      impact: "Introduced Hip-Hop to mainstream television audiences, discovered new talent, and sparked debates about authenticity versus commercial exposure.",
      keyArtists: "MC Square, Paradox, Srushti Tawade",
    },
    {
      slug: "diss-culture",
      name: "DHH Diss Culture",
      period: "2018–Present",
      region: "Pan-India",
      description: "Diss tracks and lyrical confrontations have been a significant element of DHH culture, driving engagement and debate. Major beef chains have produced some of the scene's most-discussed music.",
      impact: "Generated massive viewership and engagement, brought new audiences to DHH, and established lyrical skill as a measurable competitive element.",
      keyArtists: "KR$NA, Emiway Bantai, Muhfaad",
    },
  ];

  for (const m of movementData) {
    await db.insert(schema.movements).values(m as typeof schema.movements.$inferInsert).onConflictDoNothing();
  }

  // ─── TIMELINE EVENTS ───
  const timelineData = [
    { date: "1991", year: 1991, title: "Baba Sehgal releases 'Thanda Thanda Paani'", type: "SONG", location: "India", description: "Often cited as one of the earliest known commercial rap releases in India.", whyItMatters: "Demonstrated that rap could exist in the Indian commercial music space.", confidence: "WELL SUPPORTED", era: "1990s", category: "ORIGIN" },
    { date: "2002", year: 2002, title: "Bohemia begins releasing Punjabi rap", type: "ARTIST", location: "USA / Punjab", description: "Bohemia is among the earliest dedicated Punjabi-language rappers to gain recognition.", whyItMatters: "Pioneered Punjabi rap as a serious artistic form.", confidence: "WELL SUPPORTED", era: "2000s", category: "ORIGIN" },
    { date: "2006", year: 2006, title: "Bohemia releases 'Vich Pardesan De'", type: "ALBUM", location: "USA", description: "Often cited as one of the foundational Punjabi rap albums.", whyItMatters: "Established Punjabi rap as a viable album format.", confidence: "VERIFIED", era: "2000s", category: "SONG" },
    { date: "2008", year: 2008, title: "Mafia Mundeer collective active", type: "CREW", location: "Delhi", description: "The collective including Yo Yo Honey Singh, Raftaar, Ikka, and others was active in Delhi's music scene.", whyItMatters: "One of the earliest organized Hip-Hop collectives in India.", confidence: "WELL SUPPORTED", era: "2000s", category: "CREW" },
    { date: "2011", year: 2011, title: "DIVINE begins his Hip-Hop journey in Mumbai", type: "ARTIST", location: "Mumbai", description: "DIVINE starts writing and performing Hip-Hop in Mumbai.", whyItMatters: "Beginning of one of DHH's most influential careers.", confidence: "WELL SUPPORTED", era: "2010s", category: "ARTIST" },
    { date: "2013", year: 2013, title: "Emiway Bantai starts uploading to YouTube", type: "ARTIST", location: "Mumbai", description: "Emiway begins his career by uploading rap videos independently to YouTube.", whyItMatters: "Beginning of one of India's biggest independent music careers.", confidence: "WELL SUPPORTED", era: "2010s", category: "ARTIST" },
    { date: "2014", year: 2014, title: "Naezy releases 'Aafat!' — recorded on an iPad", type: "SONG", location: "Mumbai", description: "Naezy's debut track goes viral, showcasing raw talent from Mumbai's streets.", whyItMatters: "Became a symbol of authentic street Hip-Hop and DIY culture in India.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2015", year: 2015, title: "DIVINE & Naezy release 'Mere Gully Mein'", type: "SONG", location: "Mumbai", description: "The collaborative track becomes a cultural milestone for Indian Hip-Hop.", whyItMatters: "Arguably the most historically significant single track in DHH history.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2017", year: 2017, title: "Kalamkaar label founded", type: "LABEL", location: "Delhi", description: "KR$NA co-founds the Kalamkaar label, which becomes a major DHH institution.", whyItMatters: "Created infrastructure for Delhi's Hip-Hop scene.", confidence: "WELL SUPPORTED", era: "2010s", category: "INDUSTRY" },
    { date: "2017", year: 2017, title: "Prabh Deep releases 'Class-Sikh' on Azadi Records", type: "ALBUM", location: "Delhi", description: "Debut album that established Prabh Deep as a major voice in Delhi's underground.", whyItMatters: "Demonstrated the artistic depth possible in Indian Hip-Hop.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2017", year: 2017, title: "Seedhe Maut forms", type: "CREW", location: "Delhi", description: "Encore ABJ and Calm form the duo Seedhe Maut.", whyItMatters: "Would become one of DHH's most acclaimed acts.", confidence: "WELL SUPPORTED", era: "2010s", category: "ARTIST" },
    { date: "2018", year: 2018, title: "Emiway Bantai's 'Machayenge' goes viral", type: "SONG", location: "Mumbai", description: "The track achieves massive viewership independently.", whyItMatters: "Proved that DHH could achieve mainstream-level numbers without label support.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2019", year: 2019, title: "Gully Boy releases in theaters", type: "EVENT", location: "India", description: "Bollywood film inspired by the stories of DIVINE and Naezy brings DHH to mainstream consciousness.", whyItMatters: "Single most impactful mainstream event for Indian Hip-Hop visibility.", confidence: "VERIFIED", era: "2010s", category: "MAINSTREAM" },
    { date: "2019", year: 2019, title: "MTV Hustle Season 1 airs", type: "EVENT", location: "India", description: "India's first Hip-Hop reality television show.", whyItMatters: "Brought Hip-Hop to mainstream television audiences for the first time.", confidence: "VERIFIED", era: "2010s", category: "MAINSTREAM" },
    { date: "2019", year: 2019, title: "Seedhe Maut releases 'Bayaan'", type: "ALBUM", location: "Delhi", description: "Debut album widely praised for its technical and artistic quality.", whyItMatters: "Raised the bar for album-length projects in DHH.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2020", year: 2020, title: "MC ST∆N releases 'Tadipaar'", type: "ALBUM", location: "Pune", description: "Mixtape that became one of the most discussed DHH projects.", whyItMatters: "Introduced new sonic aesthetics (trap/drill) to the DHH conversation.", confidence: "VERIFIED", era: "2020s", category: "SONG" },
    { date: "2022", year: 2022, title: "Seedhe Maut releases 'Nayaab'", type: "ALBUM", location: "Delhi", description: "Second album pushing experimental boundaries.", whyItMatters: "Cemented Seedhe Maut as one of DHH's premier acts.", confidence: "VERIFIED", era: "2020s", category: "SONG" },
    { date: "2024", year: 2024, title: "Hanumankind's 'Big Dawgs' goes globally viral", type: "SONG", location: "Bangalore", description: "The track achieved massive international virality.", whyItMatters: "One of the biggest global moments for an Indian Hip-Hop track.", confidence: "VERIFIED", era: "2020s", category: "SONG" },
  ];

  for (const t of timelineData) {
    await db.insert(schema.timelineEvents).values(t as typeof schema.timelineEvents.$inferInsert);
  }

  // ─── BEEFS ───
  const beefData = [
    {
      slug: "krsna-vs-emiway",
      title: "KR$NA vs Emiway Bantai",
      participants: "KR$NA, Emiway Bantai",
      startDate: "2018",
      status: "Historical",
      type: "BEEF",
      context: "One of the most prominent and commercially successful beefs in DHH history. The exchange produced multiple diss tracks from both sides and generated significant viewership and debate.",
      confidence: "VERIFIED",
    },
    {
      slug: "emiway-vs-raftaar",
      title: "Emiway Bantai vs Raftaar",
      participants: "Emiway Bantai, Raftaar",
      startDate: "2018",
      status: "Historical",
      type: "BEEF",
      context: "A significant confrontation that became one of the most-viewed beef exchanges in DHH. The conflict involved issues of independence versus label structures.",
      confidence: "VERIFIED",
    },
  ];

  for (const b of beefData) {
    await db.insert(schema.beefs).values(b as typeof schema.beefs.$inferInsert).onConflictDoNothing();
  }

  // ─── LABELS ───
  const labelData = [
    {
      slug: "kalamkaar",
      name: "Kalamkaar",
      founded: "2017",
      founders: "KR$NA, Raftaar (reported; details vary)",
      city: "Delhi",
      description: "Kalamkaar is one of the most prominent independent Hip-Hop labels in India. It has been home to several major DHH artists and has played a significant role in building Delhi's rap infrastructure.",
      artists: "KR$NA, Karma, Raftaar (former)",
      status: "Active",
    },
    {
      slug: "azadi-records",
      name: "Azadi Records",
      founded: "2017",
      founders: "Mo Joshi",
      city: "Delhi",
      description: "Azadi Records is an independent label focused on socially conscious and artistically experimental Hip-Hop. It has been instrumental in supporting underground and politically engaged artists.",
      artists: "Prabh Deep, Seedhe Maut, Tienas, Ahmer",
      status: "Active",
    },
    {
      slug: "gully-gang",
      name: "Gully Gang Entertainment",
      founded: "2017",
      founders: "DIVINE",
      city: "Mumbai",
      description: "Founded by DIVINE, Gully Gang serves as both a label and collective, nurturing talent from Mumbai's Hip-Hop scene.",
      artists: "DIVINE, Shah Rule, D'Evil, Aavrutti",
      status: "Active",
    },
    {
      slug: "bantai-records",
      name: "Bantai Records",
      founded: "2019",
      founders: "Emiway Bantai",
      city: "Mumbai",
      description: "Founded by Emiway Bantai as a fully independent label, representing his vision of Hip-Hop without major label dependency.",
      artists: "Emiway Bantai, Young Galib",
      status: "Active",
    },
  ];

  for (const l of labelData) {
    await db.insert(schema.labels).values(l as typeof schema.labels.$inferInsert).onConflictDoNothing();
  }

  // ─── CREWS ───
  const crewData = [
    {
      slug: "mafia-mundeer",
      name: "Mafia Mundeer",
      founded: "~2008",
      city: "Delhi",
      members: "Yo Yo Honey Singh, Raftaar, Ikka, Lil Golu (reported members; exact membership disputed)",
      description: "Mafia Mundeer is one of the earliest known Hip-Hop collectives in India. The exact history, membership, and timeline of the group is partially disputed.",
      scene: "Delhi Hip-Hop",
      status: "Inactive / Historical",
    },
    {
      slug: "gully-gang-crew",
      name: "Gully Gang",
      founded: "2017",
      founders: "DIVINE",
      city: "Mumbai",
      members: "DIVINE, Shah Rule, D'Evil, Aavrutti, MC Altaf (associated)",
      description: "A collective and label founded by DIVINE to support Mumbai-based Hip-Hop talent.",
      scene: "Mumbai Hip-Hop",
      status: "Active",
    },
    {
      slug: "dopeadelicz",
      name: "Dopeadelicz",
      city: "Mumbai",
      description: "An early Mumbai-based Hip-Hop collective that contributed to the development of the city's underground scene.",
      scene: "Mumbai Hip-Hop",
      status: "Historical",
    },
    {
      slug: "swadesi",
      name: "Swadesi",
      city: "Mumbai",
      description: "A politically and socially conscious Hip-Hop collective from Mumbai known for multilingual rap addressing social issues.",
      scene: "Mumbai Hip-Hop",
      status: "Active",
    },
  ];

  for (const c of crewData) {
    await db.insert(schema.crews).values(c as typeof schema.crews.$inferInsert).onConflictDoNothing();
  }

  // ─── CREATORS ───
  const creatorData = [
    {
      slug: "rohan-cariappa",
      name: "Rohan Cariappa",
      platform: "YouTube",
      focus: "DHH commentary, interviews, breakdowns, historical documentation",
      description: "One of the most prominent DHH-focused content creators, known for in-depth coverage of Indian Hip-Hop culture, interviews with artists, and historical documentation.",
    },
    {
      slug: "afaik",
      name: "AFAIK",
      platform: "YouTube",
      focus: "DHH commentary, reviews, reactions",
      description: "A DHH-focused YouTube creator covering news, reactions, and discussions about Indian Hip-Hop.",
    },
  ];

  for (const cr of creatorData) {
    await db.insert(schema.creators).values(cr as typeof schema.creators.$inferInsert).onConflictDoNothing();
  }

  // ─── STORIES ───
  const storyData = [
    {
      slug: "how-indian-hip-hop-became-a-movement",
      title: "How Indian Hip-Hop Became a Movement",
      subtitle: "From scattered voices to a cultural force — tracing the evolution of DHH",
      content: "The story of Indian Hip-Hop is not a straight line. It's a web of interconnected scenes, artists, technologies, and cultural moments that gradually built what we now call DHH...",
      chapter: 1,
      era: "All",
      published: true,
    },
    {
      slug: "the-gully-story",
      title: "The Gully Story: How Mumbai's Streets Created a Movement",
      subtitle: "From block parties to Bollywood — the rise of Gully Rap",
      content: "In the narrow lanes of Mumbai's working-class neighborhoods, a sound was forming...",
      chapter: 2,
      era: "2010s",
      published: true,
    },
    {
      slug: "how-youtube-changed-dhh",
      title: "How YouTube Changed Indian Rap Forever",
      subtitle: "The platform that democratized DHH",
      content: "Before YouTube, Indian rappers had almost no way to reach audiences without label support...",
      chapter: 3,
      era: "2010s",
      published: true,
    },
    {
      slug: "delhi-underground",
      title: "How Delhi Built an Underground",
      subtitle: "The capital's contribution to Indian Hip-Hop",
      content: "Delhi's Hip-Hop scene developed differently from Mumbai's...",
      chapter: 4,
      era: "2000s–2010s",
      published: true,
    },
  ];

  for (const s of storyData) {
    await db.insert(schema.stories).values(s as typeof schema.stories.$inferInsert).onConflictDoNothing();
  }

  // ─── SONGS ───
  const songData = [
    { slug: "mere-gully-mein", title: "Mere Gully Mein", artistId: 1, features: "Naezy", releaseDate: "2015", language: "Hindi", genre: "Gully Rap", producer: "Sez on the Beat", type: "single", description: "One of the most historically significant tracks in Indian Hip-Hop.", historicalContext: "This track became the anthem of the Gully movement and helped inspire the film Gully Boy." },
    { slug: "aafat", title: "Aafat!", artistId: 2, releaseDate: "2014", language: "Hindi", genre: "Gully Rap", type: "single", description: "Naezy's viral debut recorded on an iPad.", historicalContext: "Demonstrated that authentic Hip-Hop could emerge from the most basic recording setups." },
    { slug: "machayenge", title: "Machayenge", artistId: 4, releaseDate: "2019", language: "Hindi", genre: "Hip-Hop", type: "single", description: "One of Emiway Bantai's biggest viral hits.", historicalContext: "Proved that independent DHH could achieve massive commercial numbers." },
    { slug: "thanda-thanda-paani", title: "Thanda Thanda Paani", artistId: 10, releaseDate: "1991", language: "Hindi", genre: "Pop Rap", type: "single", description: "Often cited as one of the earliest commercial rap releases in India.", historicalContext: "A pioneering moment, though its connection to Hip-Hop culture versus pop novelty is debated." },
    { slug: "big-dawgs", title: "Big Dawgs", artistId: 11, releaseDate: "2024", language: "English", genre: "Hip-Hop", type: "single", description: "Hanumankind's internationally viral track.", historicalContext: "One of the biggest global moments for Indian Hip-Hop." },
  ];

  for (const s of songData) {
    await db.insert(schema.songs).values(s as typeof schema.songs.$inferInsert).onConflictDoNothing();
  }

  // ─── ALBUMS ───
  const albumData = [
    { slug: "bayaan", title: "Bayaan", artistId: 5, releaseDate: "2019", type: "Album", label: "Azadi Records", language: "Hindi", description: "Seedhe Maut's debut album, widely praised for its technical quality.", trackCount: 12 },
    { slug: "nayaab", title: "Nayaab", artistId: 5, releaseDate: "2022", type: "Album", label: "Azadi Records", language: "Hindi", description: "Seedhe Maut's second album pushing experimental boundaries.", trackCount: 16 },
    { slug: "class-sikh", title: "Class-Sikh", artistId: 6, releaseDate: "2017", type: "Album", label: "Azadi Records", language: "Punjabi, Hindi, English", description: "Prabh Deep's debut album, critically acclaimed.", trackCount: 10 },
    { slug: "tadipaar", title: "Tadipaar", artistId: 9, releaseDate: "2020", type: "Mixtape", language: "Hindi", description: "MC ST∆N's landmark mixtape.", trackCount: 8 },
    { slug: "punya-paap", title: "Punya Paap", artistId: 1, releaseDate: "2020", type: "Album", label: "Gully Gang / Mass Appeal", language: "Hindi", description: "DIVINE's major album release.", trackCount: 14 },
  ];

  for (const a of albumData) {
    await db.insert(schema.albums).values(a as typeof schema.albums.$inferInsert).onConflictDoNothing();
  }

  console.log("Seeding complete!");
  await pool.end();
}

seed().catch(console.error);
