import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

// Loads the archive content below into Supabase. Run: npm run db:seed
// Tables must exist first — run supabase/schema.sql in the SQL Editor.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. " +
      "Copy .env.example to .env.local and fill them in."
  );
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// Seed objects below use camelCase keys; Supabase columns are snake_case.
const COLUMN_OVERRIDES: Record<string, string> = {
  trigger: "trigger_event",
  artists: "artists_list",
  label: "label_name",
};

function toRow(obj: Record<string, unknown>): Record<string, unknown> {
  const row: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    const column =
      COLUMN_OVERRIDES[key] ??
      key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
    row[column] = value;
  }
  return row;
}

async function insertAll(
  table: string,
  rows: Record<string, unknown>[],
  onConflict?: string
) {
  const mapped = rows.map(toRow);
  const query = onConflict
    ? supabase.from(table).upsert(mapped, { onConflict, ignoreDuplicates: true })
    : supabase.from(table).insert(mapped);
  const { error } = await query;
  if (error) {
    throw new Error(
      `${table}: ${error.message} - have you run supabase/schema.sql ` +
        `in the Supabase SQL Editor first?`
    );
  }
  console.log(`${table}: ${rows.length} rows`);
}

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
      careerTimeline: [
        { year: "2011", event: "Early career", description: "Began writing and performing Hip-Hop in Mumbai" },
        { year: "2013", event: "Yeh Mera Bombay", description: "Released early independent track" },
        { year: "2015", event: "Mere Gully Mein", description: "Collaborative track with Naezy becomes a cultural milestone" },
        { year: "2017", event: "Gully Gang", description: "Founded Gully Gang collective and label" },
        { year: "2019", event: "Gully Boy", description: "The Bollywood film partly inspired by his story releases" },
        { year: "2019", event: "Mass Appeal India", description: "Partnership with Mass Appeal" },
        { year: "2020", event: "Punya Paap", description: "Major album release" },
      ],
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
      careerTimeline: [
        { year: "2014", event: "Aafat!", description: "Viral debut recorded on an iPad" },
        { year: "2015", event: "Mere Gully Mein", description: "Collaboration with DIVINE" },
        { year: "2019", event: "Gully Boy", description: "Bollywood film partly inspired by his life" },
      ],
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
      careerTimeline: [
        { year: "2006", event: "Young Prozpekt", description: "Began rapping under early alias" },
        { year: "2010", event: "Early YouTube", description: "Released tracks on YouTube as one of the early Delhi rappers" },
        { year: "2017", event: "Kalamkaar", description: "Co-founded Kalamkaar label" },
        { year: "2019", event: "Diss era", description: "Major diss tracks and lyrical confrontations" },
        { year: "2021", event: "Still Here", description: "Continued prolific output and collaborations" },
      ],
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
      careerTimeline: [
        { year: "2013", event: "Early career", description: "Started uploading rap videos to YouTube" },
        { year: "2018", event: "Machayenge", description: "Viral hit establishing mainstream presence" },
        { year: "2019", event: "Bantai Records", description: "Founded independent label" },
      ],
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
      careerTimeline: [
        { year: "2017", event: "Formation", description: "Encore ABJ and Calm form Seedhe Maut" },
        { year: "2019", event: "Bayaan", description: "Debut album release" },
        { year: "2022", event: "Nayaab", description: "Second album, widely acclaimed" },
      ],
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
      careerTimeline: [
        { year: "2015", event: "Early career", description: "Emerged in Delhi's underground scene" },
        { year: "2017", event: "Class-Sikh", description: "Debut album on Azadi Records" },
        { year: "2021", event: "Tabia", description: "Experimental sophomore album" },
      ],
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
      careerTimeline: [
        { year: "2008", event: "Mafia Mundeer", description: "Part of the influential collective" },
        { year: "2012", event: "Solo career", description: "Launched independent solo career" },
        { year: "2014", event: "Mainstream breakthrough", description: "Multiple commercial hits" },
        { year: "2019", event: "MTV Hustle", description: "Judge on the rap reality show" },
      ],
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
      careerTimeline: [
        { year: "2002", event: "Early releases", description: "Among the first dedicated Punjabi rap releases" },
        { year: "2006", event: "Vich Pardesan De", description: "Landmark Punjabi rap album" },
      ],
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
      careerTimeline: [
        { year: "2018", event: "Early career", description: "Began releasing music from Pune" },
        { year: "2019", event: "Viral tracks", description: "Several tracks gained major traction" },
        { year: "2020", event: "Tadipaar", description: "Critically discussed mixtape release" },
        { year: "2022", event: "Bigg Boss 16", description: "Major mainstream exposure" },
      ],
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
      careerTimeline: [
        { year: "1991", event: "Thanda Thanda Paani", description: "One of the earliest known commercial rap releases in India" },
        { year: "1992", event: "Album releases", description: "Continued releasing rap-influenced albums" },
      ],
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
      careerTimeline: [
        { year: "2017", event: "Early career", description: "Began releasing music from Bangalore" },
        { year: "2024", event: "Big Dawgs", description: "Massive international viral hit" },
      ],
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
      careerTimeline: [
        { year: "2008", event: "Mafia Mundeer", description: "Member of the influential collective" },
        { year: "2013", event: "Solo career", description: "Established independent presence" },
      ],
      documentationScore: 55,
    },
    {
      slug: "apache-indian",
      stageName: "Apache Indian",
      realName: "Steven Kapur",
      aliases: "Don Raja",
      city: "Birmingham",
      state: null,
      country: "United Kingdom",
      activeFrom: "1990",
      languages: "English, Punjabi",
      genres: "Bhangramuffin, Reggae, Dancehall, Hip-Hop",
      bio: "British-Indian singer and reggae DJ from Handsworth, Birmingham. Apache Indian fused Jamaican ragga with Punjabi bhangra to create 'bhangramuffin', becoming one of the first British-Asian artists to reach mainstream UK and international charts in the early 1990s. His 1993 debut album No Reservations, with hits like 'Arranged Marriage', 'Chok There' and 'Don Raja', made him a global pioneer of South Asian diaspora rap and reggae fusion, selling over 11 million albums worldwide.",
      careerTimeline: [
        { year: "1990", event: "First single", description: "Releases 'Movie Over India', blending ragga and bhangra" },
        { year: "1992", event: "Signed to Island Records", description: "Major-label breakthrough after 'Chok There' and 'Don Raja'" },
        { year: "1993", event: "No Reservations", description: "Debut album; 'Arranged Marriage' reaches UK Top 20 and Mercury Prize nomination" },
        { year: "1993", event: "Boom Shack-A-Lak", description: "Global hit from Make Way for the Indian (1995 era) defining bhangramuffin sound" },
        { year: "2021", event: "British Empire Medal", description: "Honoured for services to music and young people" },
      ],
      category: "PIONEER",
      documentationScore: 65,
    },
    {
      slug: "yo-yo-honey-singh",
      stageName: "Yo Yo Honey Singh",
      realName: "Hirdesh Singh",
      aliases: "Yo Yo",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2003",
      languages: "Punjabi, Hindi, English",
      genres: "Punjabi Hip-Hop, Pop Rap, Bhangra-Pop",
      bio: "Delhi-based rapper, singer and producer who began in 2003 as an underground session musician and producer in the Punjabi scene. His debut album International Villager (2011) and viral hits 'Brown Rang' and 'Blue Eyes' made him the first Punjabi pop-rapper to dominate Indian mainstream music, Bollywood playback and YouTube simultaneously. He mentored a generation that followed, including Badshah (who was in his Mafia Mundeer group), and later returned after a health break with albums Honey 3.0 and Glory (2024).",
      careerTimeline: [
        { year: "2003", event: "Underground producer", description: "Begins as session musician and hip-hop producer in Delhi" },
        { year: "2006", event: "First collaboration", description: "Debut collaboration 'Glassy' with Ashok Masti" },
        { year: "2011", event: "International Villager", description: "Debut album; 'Brown Rang' becomes a YouTube phenomenon" },
        { year: "2012", event: "Bollywood crossover", description: "Record fee for Bollywood songs in Cocktail and Mastan" },
        { year: "2014", event: "Desi Kalakaar", description: "Second album with title track and 'Love Dose'" },
        { year: "2024", event: "Comeback albums", description: "Releases Honey 3.0 and Glory after a break for health reasons" },
      ],
      category: "FOUNDATIONAL",
      youtubeUrl: "https://www.youtube.com/channel/UC1KonH1j8WMhc5cT6Bp7NtA",
      instagramUrl: "https://www.instagram.com/yoyohoneysingh/",
      documentationScore: 90,
    },
    {
      slug: "badshah",
      stageName: "Badshah",
      realName: "Aditya Prateek Singh Sisodia",
      aliases: "Cool Equal, Badboyshah",
      city: "New Delhi",
      state: "Delhi",
      country: "India",
      activeFrom: "2006",
      languages: "Hindi, Punjabi, Haryanvi, English",
      genres: "Hindi Hip-Hop, Pop Rap",
      bio: "Delhi rapper who started in 2006 with Yo Yo Honey Singh's group Mafia Mundeer under the name Cool Equal, adopting 'Badshah' on Honey Singh's advice. After splitting in 2012 he built an independent career with 'Saturday Saturday' and 'Abhi Toh Party Shuru Hui Hai' (2014), then dominated Bollywood and independent pop-rap through the 2010s and 2020s with albums O.N.E. (2018), Ek Tha Raja (2024) and a string of billion-view hits. He later became a judge on MTV Hustle, connecting mainstream pop-rap to the underground scene.",
      careerTimeline: [
        { year: "2006", event: "Mafia Mundeer", description: "Starts career in Honey Singh's hip-hop group as Cool Equal" },
        { year: "2012", event: "Independent breakout", description: "Split from Mafia Mundeer; 'Saturday Saturday' becomes a hit (later in a Bollywood film)" },
        { year: "2014", event: "Abhi Toh Party Shuru Hui Hai", description: "Blockbuster song from Khoobsurat; crosses one billion YouTube views" },
        { year: "2018", event: "Debut album O.N.E.", description: "Original Never Ends released with singles 'Mercy' and 'Heartless'" },
        { year: "2024", event: "Ek Tha Raja", description: "Album featuring Divine, Raftaar, KR$NA, MC Stan and others" },
      ],
      category: "MAINSTREAM",
      youtubeUrl: "https://www.youtube.com/@Badshah",
      instagramUrl: "https://www.instagram.com/badboyshah/",
      documentationScore: 88,
    },
    {
      slug: "sidhu-moose-wala",
      stageName: "Sidhu Moose Wala",
      realName: "Shubhdeep Singh Sidhu",
      city: "Moosa, Mansa",
      state: "Punjab",
      country: "India",
      activeFrom: "2017",
      activeTo: "2022",
      languages: "Punjabi, Hindi, English",
      genres: "Punjabi Hip-Hop, Trap, Gangsta Rap",
      bio: "Punjabi rapper and singer from Moosa village in Mansa district, Punjab, who moved to Brampton, Canada in 2016. After writing for others, his 2017 breakthrough 'So High' and debut album PBX 1 (2018) made him one of the most influential Punjabi rappers ever, taking Punjabi hip-hop to global charts with albums like Moosetape (2021) and songs like '295' and 'Bambiha Bole'. His music centred rural Punjab, identity and protest. He was killed in 2022 at age 28, after which his posthumous releases continued to top charts worldwide.",
      careerTimeline: [
        { year: "2016", event: "Moves to Canada", description: "Graduates in electrical engineering, begins writing for Punjabi artists" },
        { year: "2017", event: "So High breakthrough", description: "Breakthrough song with Byg Byrd wins Best Lyricist at Brit Asia TV Awards" },
        { year: "2018", event: "Debut album PBX 1", description: "Charts in Canada; 'Jaat Da Muqabala' becomes an anthem" },
        { year: "2021", event: "Moosetape", description: "Third studio album including '295'; launches 5911 Records (2020)" },
        { year: "2022", event: "Death and legacy", description: "Killed at 28 in Mansa, Punjab; posthumous singles SYL and The Last Ride top charts" },
      ],
      category: "FOUNDATIONAL",
      youtubeUrl: "https://www.youtube.com/@SidhuMooseWalaOfficial",
      instagramUrl: "https://www.instagram.com/sidhu_moosewala/",
      documentationScore: 85,
    },
    {
      slug: "hiphop-tamizha",
      stageName: "Hiphop Tamizha",
      realName: "Adhi Ramachandran and Jeeva Rajasekaran",
      aliases: "HHT",
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India",
      activeFrom: "2006",
      languages: "Tamil, English",
      genres: "Tamil Hip-Hop, Kollywood Rap",
      bio: "Chennai-based duo of Adhi and Jeeva who met on Orkut in 2005 and decided to rap in Tamil rather than English to avoid sounding like imitators. Adhi's mid-2000s mixtape Viswaroobam Arambam is regarded as the first Tamil hip-hop mixtape, and their 2012 debut album Hip Hop Tamizhan was publicised as India's first Tamil hip-hop album. Viral hit 'Club le Mabbu le' (2011) and later Tamil cinema composing work made them the mainstream face of Tamil rap.",
      careerTimeline: [
        { year: "2005", event: "Adhi meets Jeeva", description: "The duo connect on Orkut and decide to make independent Tamil hip-hop" },
        { year: "2006", event: "First Tamil mixtape", description: "Adhi releases Viswaroobam Arambam, an early Tamil hip-hop mixtape" },
        { year: "2011", event: "Club le Mabbu le", description: "Viral song crosses two million YouTube views in a week" },
        { year: "2012", event: "First Tamil hip-hop album", description: "Hip Hop Tamizhan released in Chennai" },
        { year: "2015", event: "Film composing", description: "Debut as composers with the Tamil film Aambala" },
      ],
      category: "FOUNDATIONAL",
      youtubeUrl: "https://www.youtube.com/@hiphoptamizha",
      instagramUrl: "https://www.instagram.com/hiphoptamizha/",
      documentationScore: 75,
    },
    {
      slug: "brodha-v",
      stageName: "Brodha V",
      realName: "Vighnesh Shivanand",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
      activeFrom: "2008",
      languages: "English, Hindi, Tamil, Kannada",
      genres: "Hip-Hop, Battle Rap, Underground Rap",
      bio: "Bengaluru-based rapper, songwriter and producer who started by battling online on Orkut in the late 2000s, part of the same early internet scene as Divine. He co-founded the crew Machas With Attitude in 2008, released the mixtape Deathpunch! (2011), walked out of a Sony Music contract in 2015 over creative differences, and organised the first Indian rap cypher in Bengaluru in 2014. Frequently cited by Divine as an inspiration, he is a foundational figure of South Indian underground hip-hop.",
      careerTimeline: [
        { year: "2008", event: "Orkut battle scene", description: "Gains recognition through online text battles on Orkut's Insignia community" },
        { year: "2008", event: "Machas With Attitude", description: "Co-founds the crew with Smokey the Ghost and Big Nikk" },
        { year: "2011", event: "Deathpunch! mixtape", description: "First solo mixtape, limited release in the southern independent circuit" },
        { year: "2014", event: "First Indian rap cypher", description: "Organises a pioneering cypher in Bengaluru, later Delhi and Mumbai editions" },
        { year: "2015", event: "Leaves Sony Music", description: "Walks out of his contract citing creative differences to stay independent" },
      ],
      category: "SCENE BUILDER",
      instagramUrl: "https://www.instagram.com/brodhav/",
      documentationScore: 62,
    },
    {
      slug: "arivu",
      stageName: "Arivu",
      realName: "Arivarasu Kalainesan",
      city: "Arakkonam",
      state: "Tamil Nadu",
      country: "India",
      activeFrom: "2017",
      languages: "Tamil, English",
      genres: "Tamil Hip-Hop, Folk Rap, Gaana",
      bio: "Tamil rapper, singer and songwriter from Arakkonam, Tamil Nadu, raised on Tamil folk, Ambedkarite and literacy-movement songs. He joined Pa. Ranjith's The Casteless Collective in 2017 and released his debut album Therukural (2019), named among the top Indian albums of the year. His 2021 independent single 'Enjoy Enjaami' with Dhee crossed 500 million YouTube views, taking Tamil independent hip-hop to a global audience, and he later led the band Ambassa and curated Coke Studio Tamil.",
      careerTimeline: [
        { year: "2017", event: "The Casteless Collective", description: "Joins Pa. Ranjith's Chennai band addressing caste oppression through folk and rap" },
        { year: "2019", event: "Therukural", description: "Debut album; Rolling Stone India lists it among top Indian albums of 2019" },
        { year: "2021", event: "Enjoy Enjaami", description: "Independent Tamil single with Dhee goes massively viral worldwide" },
        { year: "2022", event: "Ambassa band", description: "Leads the 10-piece band blending rap with Tamil folk forms like oppari and gaana" },
        { year: "2023", event: "Coke Studio Tamil", description: "Curates season one; 'Sagavasi' becomes the season's most-listened song" },
      ],
      category: "INNOVATOR",
      documentationScore: 70,
    },
    {
      slug: "raja-kumari",
      stageName: "Raja Kumari",
      realName: "Svetha Yallapragada Rao",
      city: "Claremont, California",
      state: "California",
      country: "United States",
      activeFrom: "2012",
      languages: "English, Hindi, Telugu, Sanskrit",
      genres: "Hip-Hop, Pop Rap, Indo-American Fusion",
      bio: "American rapper and songwriter of Telugu origin from Claremont, California, trained in Indian classical dance from age five and a freestyle MC from her teens. Before her own solo career she became an in-demand songwriter in the US, co-writing hits for Fall Out Boy ('Centuries'), Iggy Azalea and Gwen Stefani, then released solo projects The Come Up (2016), BLOODLINE (2019), HBIC (2022) and The Bridge (2023). She bridges US hip-hop and Indian identity, collaborated with Divine and Sidhu Moose Wala, judged MTV Hustle season one, and founded Godmother Records in 2022.",
      careerTimeline: [
        { year: "2012", event: "First major placement", description: "Co-writes 'Change Your Life' for Iggy Azalea" },
        { year: "2016", event: "The Come Up", description: "Debut EP released on Epic Records including 'Mute'" },
        { year: "2019", event: "MTV Hustle judge", description: "Judge on season one of the Indian rap reality show" },
        { year: "2021", event: "'US' with Sidhu Moose Wala", description: "Collaborates on Moosetape, connecting US and Punjabi rap" },
        { year: "2022", event: "Godmother Records", description: "Founds her own independent label; releases HBIC EP" },
        { year: "2023", event: "The Bridge", description: "Debut studio album released independently" },
      ],
      category: "INNOVATOR",
      documentationScore: 78,
    },
  ];

  await insertAll("artists", artistData, "slug");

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

  await insertAll("scenes", sceneData, "slug");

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

  await insertAll("movements", movementData, "slug");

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
    { date: "1993", year: 1993, title: "Apache Indian's No Reservations breaks British-Asian acts into global charts", type: "ALBUM", location: "London / Jamaica", description: "Debut album of bhangramuffin pioneer Apache Indian; 'Arranged Marriage' reaches UK Top 20.", whyItMatters: "First major international breakthrough for a British-Asian rap/reggae artist, years before desi hip-hop had a name.", confidence: "VERIFIED", era: "1990s", category: "ORIGIN" },
    { date: "2003", year: 2003, title: "Honey Singh begins as a Delhi underground producer", type: "ARTIST", location: "New Delhi", description: "Hirdesh Singh starts as a session musician and hip-hop producer in Delhi's underground Punjabi scene.", whyItMatters: "Start of the career that would take Punjabi pop-rap to India's mainstream.", confidence: "WELL SUPPORTED", era: "2000s", category: "ORIGIN" },
    { date: "2011", year: 2011, title: "Honey Singh releases International Villager; 'Brown Rang' goes viral", type: "ALBUM", location: "New Delhi", description: "Debut studio album whose videos rank among the most-trending in India that year.", whyItMatters: "Proved an independent Punjabi pop-rap album could reach mass audiences on YouTube alone.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2012", year: 2012, title: "Badshah breaks out independently after leaving Mafia Mundeer", type: "ARTIST", location: "New Delhi", description: "After splitting from Honey Singh's group, Badshah builds a solo career that leads to 'Saturday Saturday' and Bollywood hits.", whyItMatters: "Marks the start of the second great commercial wave of Hindi pop-rap, separate from its founder.", confidence: "WELL SUPPORTED", era: "2010s", category: "ARTIST" },
    { date: "2012", year: 2012, title: "Hiphop Tamizha releases India's first Tamil hip-hop album", type: "ALBUM", location: "Chennai", description: "Adhi and Jeeva launch Hip Hop Tamizhan in Chennai after years of online Tamil rap.", whyItMatters: "Established Tamil-language rap as an album format, not just film songs.", confidence: "VERIFIED", era: "2010s", category: "ALBUM" },
    { date: "2014", year: 2014, title: "Battle Bars Bombay gives Indian battle rap a live platform", type: "BATTLE", location: "Mumbai", description: "Mumbai crew Elsewhere (Poetik Justis, E.M.F, Kav-E, Noxious D, Infamous) establishes B3 at Narli Bagh, Dadar.", whyItMatters: "First sustained live battle league culture in India, growing out of Sunday cyphers.", confidence: "WELL SUPPORTED", era: "2010s", category: "BATTLE" },
    { date: "2016", year: 2016, title: "Raja Kumari releases The Come Up and earns BMI Pop Award for 'Centuries'", type: "SONG", location: "Los Angeles", description: "Indian-American rapper's debut EP arrives the same year she is honoured for co-writing Fall Out Boy's hit.", whyItMatters: "Placed a desi voice inside global pop songwriting's mainstream, a route few Indian-origin artists had taken.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2017", year: 2017, title: "Sidhu Moose Wala breaks through with 'So High'", type: "SONG", location: "Punjab / Canada", description: "Written in Canada and rooted in Punjab, the song wins Best Lyricist at the Brit Asia TV Music Awards.", whyItMatters: "Announced the global Punjabi trap wave that would dominate the next five years.", confidence: "VERIFIED", era: "2010s", category: "SONG" },
    { date: "2019", year: 2019, title: "Arivu releases Therukural, a landmark Tamil hip-hop album", type: "ALBUM", location: "Chennai", description: "Debut album mixing Tamil folk, Ambedkarite thought and rap; named among Rolling Stone India's top albums of 2019.", whyItMatters: "Brought Dalit politics and Tamil folk forms into mainstream Indian hip-hop lyricism.", confidence: "VERIFIED", era: "2010s", category: "ALBUM" },
    { date: "2021", year: 2021, title: "'Enjoy Enjaami' takes Tamil independent music global", type: "SONG", location: "Chennai", description: "Arivu and Dhee's independent Tamil single crosses 500 million YouTube views.", whyItMatters: "Broke the glass ceiling for Tamil indie music worldwide without film backing.", confidence: "VERIFIED", era: "2020s", category: "SONG" },
    { date: "2022", year: 2022, title: "Sidhu Moose Wala is killed at 28; posthumous releases top charts", type: "ARTIST", location: "Mansa, Punjab", description: "Punjabi rap's biggest global star is shot dead near his village; songs like SYL and The Last Ride release posthumously to record audiences.", whyItMatters: "His legacy reshaped Punjabi music's global presence and sparked lasting debate on protest music and violence in lyrics.", confidence: "VERIFIED", era: "2020s", category: "ARTIST" },
  ];

  await insertAll("timeline_events", timelineData);

  const battleData = [
    {
      slug: "insignia-orkut-text-battles",
      title: "Insignia (Orkut) text battles",
      participants: "Early online scene including DIVINE, Brodha V and Poetik Justis (NV23)",
      date: "2008",
      venue: "Online (Orkut community Insignia)",
      city: "Online",
      league: "Insignia",
      format: "Text battles",
      result: "Incubator for India's first online rap generation; much of the archive was lost when Orkut shut down in 2014.",
      description: "Before streaming-era DHH, aspiring rappers met on the Orkut community Insignia, founded by Speed Ice and D'Brassic in 2008, battling in text form. The forum is described by producers of the era as a landmark in Indian hip-hop and a survival space for the genre in the early 2010s.",
      confidence: "WELL SUPPORTED",
    },
    {
      slug: "vh1-rap-battles-2011",
      title: "VH1 Rap Battles (2011)",
      participants: "Young Dirrt (MC Zing F.Dirrt) and televised contestants",
      date: "2011",
      league: "VH1 India",
      format: "Televised rap battle competition",
      result: "Won by Young Dirrt (MC Zing F.Dirrt), the Manipur-born, Bengaluru-based battler.",
      description: "An early nationally televised battle-rap contest, years before league culture took root. Its winner Zing F.Dirrt became one of the few Indian battle MCs active internationally in that period.",
      confidence: "WELL SUPPORTED",
    },
    {
      slug: "emf-vs-devil-civil-war-2015",
      title: "E.M.F vs D'Evil — Battle Bars Bombay 'Civil War'",
      participants: "E.M.F, D'Evil",
      date: "2015-04-22",
      city: "Mumbai",
      league: "Battle Bars Bombay (B3)",
      format: "Written battle (live stage)",
      result: "Listed among the best rap battles of 2015 worldwide by BattleRap.com.",
      description: "B3 was founded in 2014 by Mumbai crew Elsewhere (Poetik Justis, Kav-E, E.M.F, Noxious D, Infamous) after Sunday cyphers at Narli Bagh, Dadar. Civil War (2015) became an internationally recognised document of India's first live written-battle league.",
      confidence: "VERIFIED",
    },
    {
      slug: "6fu-frontline-2017",
      title: "6FU Frontline — Delhi (2017)",
      participants: "Delhi underground battlers",
      date: "2017",
      city: "New Delhi",
      league: "6FU",
      format: "Live battle event",
      result: "6FU's first event, widely described as India's first rap battle event in regional languages.",
      description: "Launched in 2017 by the production house 6FU, Frontline in Delhi brought structured live battling — including Hindi and other regional-language rounds — to a wider underground audience, alongside Delhi's Spit Dope Inc. weekend battles at Deer Park, Hauz Khas.",
      confidence: "WELL SUPPORTED",
    },
    {
      slug: "poetik-justis-vs-danny-myers",
      title: "Poetik Justis vs Danny Myers — Rolling Loud India",
      participants: "Poetik Justis, Danny Myers ('Bar God')",
      date: "2025",
      city: "Mumbai",
      league: "Versus at Rolling Loud India",
      format: "International showcase battle",
      result: "International headline matchup at a major festival; a landmark moment for Indian battle rap.",
      description: "Mumbai battler Poetik Justis — who began as NV23 in Orkut's Insignia text battles and co-founded Battle Bars Bombay in 2014 — faced US battle legend Danny Myers on the Rolling Loud India stage, facilitated by Versus. The matchup symbolises Indian battle rap's arrival on a global festival stage.",
      confidence: "WELL SUPPORTED",
    },
  ];

  await insertAll("battles", battleData, "slug");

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

  await insertAll("beefs", beefData, "slug");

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

  await insertAll("labels", labelData, "slug");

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

  await insertAll("crews", crewData, "slug");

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

  await insertAll("creators", creatorData, "slug");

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

  await insertAll("stories", storyData, "slug");

  // ─── SONGS ───
  const songData = [
    { slug: "mere-gully-mein", title: "Mere Gully Mein", artistId: 1, features: "Naezy", releaseDate: "2015", language: "Hindi", genre: "Gully Rap", producer: "Sez on the Beat", type: "single", description: "One of the most historically significant tracks in Indian Hip-Hop.", historicalContext: "This track became the anthem of the Gully movement and helped inspire the film Gully Boy." },
    { slug: "aafat", title: "Aafat!", artistId: 2, releaseDate: "2014", language: "Hindi", genre: "Gully Rap", type: "single", description: "Naezy's viral debut recorded on an iPad.", historicalContext: "Demonstrated that authentic Hip-Hop could emerge from the most basic recording setups." },
    { slug: "machayenge", title: "Machayenge", artistId: 4, releaseDate: "2019", language: "Hindi", genre: "Hip-Hop", type: "single", description: "One of Emiway Bantai's biggest viral hits.", historicalContext: "Proved that independent DHH could achieve massive commercial numbers." },
    { slug: "thanda-thanda-paani", title: "Thanda Thanda Paani", artistId: 10, releaseDate: "1991", language: "Hindi", genre: "Pop Rap", type: "single", description: "Often cited as one of the earliest commercial rap releases in India.", historicalContext: "A pioneering moment, though its connection to Hip-Hop culture versus pop novelty is debated." },
    { slug: "big-dawgs", title: "Big Dawgs", artistId: 11, releaseDate: "2024", language: "English", genre: "Hip-Hop", type: "single", description: "Hanumankind's internationally viral track.", historicalContext: "One of the biggest global moments for Indian Hip-Hop." },
    { slug: "chok-there", title: "Chok There", artistId: 13, releaseDate: "1993", language: "English, Punjabi", genre: "Bhangramuffin", producer: "Simon & Diamond", type: "single", description: "Breakthrough single built on Punjabi phrase and ragga energy.", historicalContext: "Helped define bhangramuffin and took a British-Asian sound to global stages in the early 1990s." },
    { slug: "arranged-marriage", title: "Arranged Marriage", artistId: 13, releaseDate: "1993", language: "English, Punjabi", genre: "Bhangramuffin", type: "single", description: "Satirical hit about arranged marriage and diaspora expectations.", historicalContext: "UK Top 20 hit; frank social lyrics made it controversial and groundbreaking in British-Asian music." },
    { slug: "brown-rang", title: "Brown Rang", artistId: 14, releaseDate: "2012", language: "Punjabi", genre: "Pop Rap", producer: "Yo Yo Honey Singh", type: "single", description: "Viral hit from International Villager (2011).", historicalContext: "One of the most-viewed Indian videos of its year; announced Honey Singh's mainstream takeover." },
    { slug: "blue-eyes", title: "Blue Eyes", artistId: 14, releaseDate: "2013", language: "Punjabi, Hindi", genre: "Pop Rap", producer: "Yo Yo Honey Singh", type: "single", description: "Chart-topping single that extended his hit run.", historicalContext: "Part of the early-2010s wave that made Punjabi pop-rap India's dominant pop sound." },
    { slug: "abhi-toh-party-shuru-hui-hai", title: "Abhi Toh Party Shuru Hui Hai", artistId: 15, features: "Aastha Gill", releaseDate: "2014", language: "Hindi", genre: "Pop Rap", type: "single", description: "Blockbuster party song from the film Khoobsurat.", historicalContext: "Crossed one billion YouTube views; signature song of Badshah's Bollywood crossover era." },
    { slug: "dj-waley-babu", title: "DJ Waley Babu", artistId: 15, features: "Aastha Gill", releaseDate: "2015", language: "Punjabi, Hindi", genre: "Pop Rap", type: "single", description: "Independently released viral hit that topped Indian iTunes within a day.", historicalContext: "Proved Badshah could dominate charts without film backing, a turning point for indie pop-rap." },
    { slug: "so-high", title: "So High", artistId: 16, releaseDate: "2017", language: "Punjabi", genre: "Gangsta Rap", producer: "Byg Byrd", type: "single", description: "Breakthrough song written after moving to Canada.", historicalContext: "Won Best Lyricist at the 2017 Brit Asia TV Music Awards and launched Sidhu Moose Wala globally." },
    { slug: "295", title: "295", artistId: 16, releaseDate: "2021", language: "Punjabi", genre: "Hip-Hop", type: "single", description: "Protest song named after Section 295 of the Indian Penal Code, from Moosetape.", historicalContext: "Widely discussed as commentary on free speech in India; signature song of his later catalogue." },
    { slug: "club-le-mabbu-le", title: "Club le Mabbu le", artistId: 17, releaseDate: "2011", language: "Tamil", genre: "Tamil Hip-Hop", type: "single", description: "Breakthrough viral Tamil rap song.", historicalContext: "Crossed two million views within a week and led to the duo being launched as an official brand." },
    { slug: "enjoy-enjaami", title: "Enjoy Enjaami", artistId: 19, features: "Dhee", releaseDate: "2021", language: "Tamil", genre: "Tamil Hip-Hop", producer: "Santhosh Narayanan", label: "Maajja", type: "single", description: "Independent Tamil single about land, labour and belonging.", historicalContext: "Crossed 500 million YouTube views; a landmark moment for Tamil independent music worldwide." },
  ];

  await insertAll("songs", songData, "slug");

  // ─── ALBUMS ───
  const albumData = [
    { slug: "bayaan", title: "Bayaan", artistId: 5, releaseDate: "2019", type: "Album", label: "Azadi Records", language: "Hindi", description: "Seedhe Maut's debut album, widely praised for its technical quality.", trackCount: 12 },
    { slug: "nayaab", title: "Nayaab", artistId: 5, releaseDate: "2022", type: "Album", label: "Azadi Records", language: "Hindi", description: "Seedhe Maut's second album pushing experimental boundaries.", trackCount: 16 },
    { slug: "class-sikh", title: "Class-Sikh", artistId: 6, releaseDate: "2017", type: "Album", label: "Azadi Records", language: "Punjabi, Hindi, English", description: "Prabh Deep's debut album, critically acclaimed.", trackCount: 10 },
    { slug: "tadipaar", title: "Tadipaar", artistId: 9, releaseDate: "2020", type: "Mixtape", language: "Hindi", description: "MC ST∆N's landmark mixtape.", trackCount: 8 },
    { slug: "punya-paap", title: "Punya Paap", artistId: 1, releaseDate: "2020", type: "Album", label: "Gully Gang / Mass Appeal", language: "Hindi", description: "DIVINE's major album release.", trackCount: 14 },
    { slug: "no-reservations", title: "No Reservations", artistId: 13, releaseDate: "1993", type: "Album", label: "Island Records", language: "English, Punjabi", description: "Debut album recorded in Jamaica; Mercury Prize nominated.", trackCount: 14 },
    { slug: "international-villager", title: "International Villager", artistId: 14, releaseDate: "2011", type: "Album", label: "Speed Records", language: "Punjabi, Hindi, English", description: "Debut studio album including Brown Rang and Angreji Beat.", trackCount: 14 },
    { slug: "hip-hop-tamizhan", title: "Hip Hop Tamizhan", artistId: 17, releaseDate: "2012", type: "Album", language: "Tamil, English", description: "Publicised as India's first Tamil hip-hop album.", trackCount: 12 },
    { slug: "moosetape", title: "Moosetape", artistId: 16, releaseDate: "2021", type: "Album", language: "Punjabi, Hindi, English", description: "Third studio album including 295; charted internationally.", trackCount: 32 },
    { slug: "therukural", title: "Therukural", artistId: 19, releaseDate: "2019", type: "Album", language: "Tamil, English", description: "Debut album; Voice of the Street. Listed among Rolling Stone India's top albums of 2019.", trackCount: 12 },
  ];

  await insertAll("albums", albumData, "slug");

  console.log("Seeding complete!");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
