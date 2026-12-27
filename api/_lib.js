// First Light feed builder v13: live RSS/Atom from independent good-news
// publishers plus a small set of regional wires filtered by the same gates.
// No API keys, no AI rewriting: headlines, summaries and photos are the
// publishers' own, linked back to the original story.
const SOURCES=[
 {name:'Good News Network',url:'https://www.goodnewsnetwork.org/feed/',domain:'goodnewsnetwork.org',region:'Global',lon:-40,lat:30,cap:30,tier:'good-news'},
 {name:'Good Good Good',url:'https://www.goodgoodgood.co/feed',domain:'goodgoodgood.co',region:'Global',lon:-95,lat:38,cap:28,tier:'good-news'},
 {name:'The Optimist Daily',url:'https://www.optimistdaily.com/feed/',domain:'optimistdaily.com',region:'Global',lon:-20,lat:35,cap:24,tier:'good-news'},
 {name:'Reasons to be Cheerful',url:'https://reasonstobecheerful.world/feed/',domain:'reasonstobecheerful.world',region:'Global',lon:0,lat:45,cap:24,tier:'good-news'},
 {name:'The Better India',url:'https://www.thebetterindia.com/feed/',domain:'thebetterindia.com',region:'India',lon:78,lat:21,cap:30,tier:'good-news'},
 {name:'Nice News',url:'https://nicenews.com/feed/',domain:'nicenews.com',region:'Global',lon:-95,lat:38,cap:16,tier:'good-news'},
 {name:'DailyGood',url:'https://www.dailygood.org/feed/',domain:'dailygood.org',region:'Global',lon:10,lat:40,cap:24,tier:'good-news'},
 {name:'Squirrel News',url:'https://squirrel-news.net/feed/',domain:'squirrel-news.net',region:'Global',lon:13,lat:52,cap:24,tier:'good-news'},
 {name:"Tank's Good News",url:'https://www.tanksgoodnews.com/feed',domain:'tanksgoodnews.com',region:'United States',lon:-95,lat:38,cap:16,tier:'good-news'},
 {name:'The Happy Broadcast',url:'https://thehappybroadcast.com/feed',domain:'thehappybroadcast.com',region:'Global',lon:12,lat:45,cap:26,tier:'good-news'},
 {name:'Happy Eco News',url:'https://happyeconews.com/feed',domain:'happyeconews.com',region:'Global',lon:-30,lat:35,cap:26,tier:'planet'},
 {name:'Mongabay',url:'https://news.mongabay.com/feed',domain:'mongabay.com',region:'Global',lon:100,lat:5,cap:26,tier:'planet'},
 {name:'Fix The News',url:'https://fixthenews.com/feed',domain:'fixthenews.com',region:'Global',lon:20,lat:25,cap:16,tier:'good-news'},
 {name:'Shareable',url:'https://www.shareable.net/feed',domain:'shareable.net',region:'Global',lon:-90,lat:35,cap:14,tier:'community'},
 {name:'Kindness.org',url:'https://kindness.org/feed',domain:'kindness.org',region:'Global',lon:-75,lat:40,cap:12,tier:'kindness'},
 {name:'Upworthy',url:'https://www.upworthy.com/feed',domain:'upworthy.com',region:'United States',lon:-95,lat:38,cap:14,tier:'good-news'},
 {name:'Grist',url:'https://grist.org/feed/',domain:'grist.org',region:'United States',lon:-100,lat:39,cap:16,tier:'planet'},
 {name:'Canary Media',url:'https://www.canarymedia.com/feed',domain:'canarymedia.com',region:'United States',lon:-95,lat:38,cap:24,tier:'planet'},
 {name:'YourStory',url:'https://yourstory.com/feed',domain:'yourstory.com',region:'India',lon:78,lat:21,cap:14,tier:'community'},
 {name:'BBC World',url:'https://feeds.bbci.co.uk/news/world/rss.xml',domain:'bbc.co.uk',region:'Global',lon:0,lat:51,cap:8,tier:'wire'},
 {name:'ABC News Australia',url:'https://www.abc.net.au/news/feed/51120/rss.xml',domain:'abc.net.au',region:'Australia',lon:134,lat:-25,cap:8,tier:'wire'},
 {name:'CBC',url:'https://www.cbc.ca/cmlink/rss-topstories',domain:'cbc.ca',region:'Canada',lon:-100,lat:56,cap:8,tier:'wire'},
 {name:'RNZ',url:'https://www.rnz.co.nz/rss/national.xml',domain:'rnz.co.nz',region:'New Zealand',lon:172,lat:-42,cap:8,tier:'wire'},
 {name:'Channel NewsAsia',url:'https://www.channelnewsasia.com/rssfeeds/8395986',domain:'channelnewsasia.com',region:'Singapore',lon:104,lat:1,cap:8,tier:'wire'},
 {name:'Japan Times',url:'https://www.japantimes.co.jp/feed/',domain:'japantimes.co.jp',region:'Japan',lon:138,lat:37,cap:8,tier:'wire'},
 {name:'Al Jazeera',url:'https://www.aljazeera.com/xml/rss/all.xml',domain:'aljazeera.com',region:'Global',lon:51,lat:25,cap:8,tier:'wire'},
 {name:'Anthropocene',url:'https://www.anthropocenemagazine.org/feed/',domain:'anthropocenemagazine.org',region:'Global',lon:-95,lat:38,cap:16,tier:'planet'},
 {name:'ScienceDaily',url:'https://www.sciencedaily.com/rss/top/science.xml',domain:'sciencedaily.com',region:'Global',lon:-95,lat:38,cap:10,tier:'wire'},
 {name:'Smithsonian',url:'https://www.smithsonianmag.com/rss/latest_articles/',domain:'smithsonianmag.com',region:'Global',lon:-95,lat:38,cap:10,tier:'wire'},
 {name:'Sunny Skyz',url:'https://feeds.feedburner.com/SunnySkyz',domain:'sunnyskyz.com',region:'United States',lon:-95,lat:38,cap:18,tier:'good-news'},
 {name:'Good News Post',url:'https://goodnewspost.co.uk/feed/',domain:'goodnewspost.co.uk',region:'United Kingdom',lon:-2,lat:54,cap:14,tier:'good-news'},
 {name:'Not All News Is Bad',url:'https://notallnewsisbad.com/feed/',domain:'notallnewsisbad.com',region:'United States',lon:-95,lat:38,cap:10,tier:'good-news'},
 {name:'Good News Pilipinas',url:'https://www.goodnewspilipinas.com/feed/',domain:'goodnewspilipinas.com',region:'Philippines',lon:122,lat:13,cap:8,tier:'good-news'},
 {name:'The Good News Movement',url:'https://www.thegoodnewsmovement.com/feed/',domain:'thegoodnewsmovement.com',region:'Australia',lon:134,lat:-25,cap:8,tier:'good-news'},
 {name:'Guardian Environment',url:'https://www.theguardian.com/environment/rss',domain:'theguardian.com',region:'United Kingdom',lon:-2,lat:54,cap:8,tier:'wire'},
 {name:'Romania Insider',url:'https://www.romania-insider.com/feed',domain:'romania-insider.com',region:'Romania',lon:25,lat:46,cap:6,tier:'wire'},
 {name:'Malay Mail Life',url:'https://www.malaymail.com/feed/rss/life',domain:'malaymail.com',region:'Malaysia',lon:102,lat:4,cap:6,tier:'wire'},
 {name:'Buenos Aires Times',url:'https://www.batimes.com.ar/feed',domain:'batimes.com.ar',region:'Argentina',lon:-64,lat:-35,cap:6,tier:'wire'},
 {name:'VnExpress Life',url:'https://e.vnexpress.net/rss/life.rss',domain:'vnexpress.net',region:'Vietnam',lon:106,lat:16,cap:6,tier:'wire'},
 {name:'Antara English',url:'https://en.antaranews.com/rss/news.xml',domain:'antaranews.com',region:'Indonesia',lon:107,lat:-6,cap:6,tier:'wire'},
 {name:'Arab News',url:'https://www.arabnews.com/rss.xml',domain:'arabnews.com',region:'Saudi Arabia',lon:45,lat:24,cap:5,tier:'wire'},
 {name:'ERR News',url:'https://news.err.ee/rss',domain:'err.ee',region:'Estonia',lon:25,lat:59,cap:5,tier:'wire'},
 {name:'Andina',url:'https://andina.pe/ingles/rss',domain:'andina.pe',region:'Peru',lon:-75,lat:-9,cap:5,tier:'wire'},
 {name:'Jamaica Observer',url:'https://www.jamaicaobserver.com/feed/',domain:'jamaicaobserver.com',region:'Jamaica',lon:-77,lat:18,cap:5,tier:'wire'},
 {name:'Greek Reporter',url:'https://greekreporter.com/feed/',domain:'greekreporter.com',region:'Greece',lon:22,lat:39,cap:5,tier:'wire'},
 {name:'LSM Latvia',url:'https://eng.lsm.lv/rss/',domain:'lsm.lv',region:'Latvia',lon:25,lat:57,cap:5,tier:'wire'},
 {name:'Croatia Week',url:'https://www.croatiaweek.com/feed/',domain:'croatiaweek.com',region:'Croatia',lon:16,lat:45,cap:5,tier:'wire'},
 {name:'South China Morning Post',url:'https://www.scmp.com/rss/91/feed',domain:'scmp.com',region:'China',lon:105,lat:35,cap:5,tier:'wire'},
 {name:'Premium Times',url:'https://www.premiumtimesng.com/feed',domain:'premiumtimesng.com',region:'Nigeria',lon:8,lat:10,cap:5,tier:'wire'},
 {name:'Prague Morning',url:'https://praguemorning.cz/feed/',domain:'praguemorning.cz',region:'Czechia',lon:15,lat:50,cap:5,tier:'wire'},
 {name:'Notes from Poland',url:'https://notesfrompoland.com/feed/',domain:'notesfrompoland.com',region:'Poland',lon:19,lat:52,cap:5,tier:'wire'},
 {name:'Portugal Resident',url:'https://www.portugalresident.com/feed/',domain:'portugalresident.com',region:'Portugal',lon:-8,lat:40,cap:5,tier:'wire'},
 {name:'Hungary Today',url:'https://hungarytoday.hu/feed/',domain:'hungarytoday.hu',region:'Hungary',lon:20,lat:47,cap:5,tier:'wire'},
 {name:'DW English',url:'https://rss.dw.com/rdf/rss-en-all',domain:'dw.com',region:'Germany',lon:10,lat:51,cap:5,tier:'wire'},

];
const FRESH_DAYS=30;
const BAD=/\b(killed|kills|kill|killing|dies|died|obituary|accused|sanctions|warfare|strikes in|disrupt\w*|deported|tariffs?|swap line|swelters?|chess|organ donation|data centers?|flight delays|murder\w*|shooting|shot dead|war crime|airstrike\w*|bomb\w*|terror\w*|rape|abuse|scandal|outrage|furious|slams|dies in|death toll|crisis worsens|devastat\w*|horrific|nightmare|you won'?t believe|shocking|viral video|giveaway|discount|coupon|deal of|shop now|sponsored|fundrais\w*|donate now|go ?fund ?me|horoscope|lottery|lotto|jackpot|casino|betting|quote of the day|good news in history|christmas greetings|annual report|what gift|gift guide|watch list|movies to watch|gifts to bring|protest\w*|strike action|resign\w*|arrest\w*|charged with|trial|verdict|guilty|prison|jail|flood\w* kill|earthquake|wildfire|hurricane|missile|invasion|ceasefire|hostage|election campaign|democrats?|republicans?|trump|biden|netanyahu|putin|zelensky|stock market|shares fall|shares rise|earnings|quarterly|ipo|merger|layoffs?|bankrupt\w*|inflation|recession|deadly|grim picture|landslides?|gaps in support|prediction|premier league|\bnba\b|fall silent|ecommerce|bans on development|search for survivors)\b/i;
const STRONG=/\b(saved?|rescu\w+|recover\w+|restor\w+|protect\w+|breakthrough|discov\w+|wins?|won|award|kindness|volunteer\w*|reunit\w+|adopt\w+|heal\w*|cure|conservation|endangered|release[ds]?|celebrat\w+|donat\w+|milestone|eradicate\w*|honou?r\w*|reviv\w+|comeback|hero\w*|phase out|grant for|free lunch|serving .* food|celebrates? \d|charity|champion|making new|require .* to protect|record .*bonus|outsell\w+|passes? .*law|animal welfare|skyrocket\w+|literacy|sanitation|seaweed|miracle|finally retire)/i;
const COMMERCIAL=/(divorce|ex-wife|ex-husband|bitter .*battle|ordered to pay|outlines .*approach|nutritional approach|contains milk lipids|product traceability|formula milk|now available to buy|shop the collection|limited-time offer)/i;
const NEGWIRE=/(hiding actual costs|reimbursement cuts?|planned cuts|funding model hiding|urges restraint on .* consumption|energy drink consumption|poll:|voting preferences|hard-right|cyber attacks?|jailed|hospitali[sz]ation|dangerous .*climb|won'?t pay|sovereignty bill|debt-for-assets|economic winter|conflict-hit|abducted|martyred|healthcare giants|delivers over .*trucks|production of gold|winter bonus|services being restored|mobile user issue|rebuts|call for release|honours? .*remembers|tackle .*crisis|social care crisis|ev war|costly comeback|gaining ground in .* war|package insert|ministry orders|drug label|side effects? update)/i;
const NEGLEAK=/(climate crisis|funding gaps?|face hurdles|conflict continue|hunting and conflict|worsened by climate|amazon burns|burns as|at risk of|in decline|struggling to|shortage of|underfunded|overcrowded|threatens to|warns? of|fears? of|disease.*worsen|revive .*interest in climate)/i;
const RESCUEOK=/\b(rescu\w+|saved?|recover\w+|surviv\w+|reunit\w+|found safe|hero\w*)\b/i;
const DEATH=/(\bbody (?:was |has been |is )?(?:recovered|found|retrieved)\b|\b(?:recovered|found|retrieved) (?:a |the |his |her |their )?body\b|\bremains (?:were |was )?(?:recovered|found|identified)\b|\bfound dead\b|\bdead body\b|\bdrown(?:ed|ing|s)?\b|\bfatal(?:ly|ities|ity)?\b|\bperished\b|\bgoes missing\b|\bwent missing\b|\bmissing (?:student|man|woman|boy|girl|child|teenager|swimmer|hiker|person) (?:found|recovered)\b|\bdeath (?:of|toll)\b|\bdied\b|\bpasses away\b|\bpassed away\b)/i;
const DEATH_EXCERPT=/(\bbody (?:was |has been )?(?:recovered|found|retrieved)\b|\b(?:recovered|found) (?:a |the )body\b|\bfound dead\b|\bremains (?:were |was )?(?:recovered|found)\b)/i;
function isDeathStory(title,excerpt){return DEATH.test(title||'')||DEATH_EXCERPT.test(String(excerpt||'').slice(0,260))}
const SUMDEATH=/(\bdeath threats?\b|\bthreatened to kill\b|\b(?:crash|accident|fire|attack|explosion|collapse|disaster|derailed)\b[^.]{0,90}\bkilled\b|\bkilled\s+\d+\b|\b\d+\s+(?:people\s+)?(?:were\s+)?killed\b|\bdeath toll\b|\bshot and killed\b|\bmurdered\b)/i;
function isNegativeSummary(title,excerpt){return /\bhidden threat\b|\bdiscover\w*\b[^.]{0,40}\bthreat\b/i.test(title||'')||SUMDEATH.test(String(excerpt||'').slice(0,700))}
// Heavy background is not a light good-news story even when the headline
// outcome is positive: recent death, forced displacement, a mental-health
// crisis, or melting ice dominating the summary. Positive protection,
// mental-health support/treatment, and glaciers making new ice can pass
// and are categorised below.
function isHeavyStory(title,excerpt){
 const text=((title||'')+' '+String(excerpt||'').slice(0,700));
 const historicalDeath=/\blate (?:father|mother|husband|wife|grandfather|grandmother)\b[^.]{0,80}\b(?:died|death)\b|\b(?:father|mother|husband|wife) died (?:before|years ago)\b/i.test(text);
 if(!historicalDeath&&/\b(?:death|deaths|died|dying|killed|murdered|suicide|self-harm|fatal|body recovered|found dead)\b/i.test(text))return true;
 if(/\b(?:refugee camp|displaced (?:people|families|children)|forced to flee|fled (?:war|persecution|violence)|fleeing (?:war|persecution|violence))\b/i.test(text))return true;
 if(/\b(?:suicidal|mental[- ]health crisis|severe depression|self-harm)\b/i.test(text))return true;
 if(/\bglaciers?\b[^.]{0,60}\b(?:melting|retreating|shrinking|disappearing|collapsing)\b|\bmelting glaciers?\b|\bice loss\b/i.test(text))return true;
 // V20 audit: heavy backgrounds that slipped through as Kindness/Planet.
 if(/\b(?:inmates?|prisoners?|paralyz\w+|paralys\w+|orphaned|strippers?|strip club|illegal wildlife trade|taken from (?:her|his|its|their) family|beside (?:his|her|its|their) mother'?s body|mother'?s body|mudslide|landslide emergency)\b/i.test(text))return true;
 if(/\brefugees?\b/i.test(text)&&!/\b(?:granted protection|under \w+ protection|temporary protection)\b/i.test(text))return true;
 if(/\b(?:civil war|war of aggression|armed escort|border fence|military strike|airstrikes?|missile strikes?|invasion|hostages?)\b/i.test(text))return true;
 return false;
}
const MONTHS={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11};
function staleEvent(excerpt,now=Date.now()){
 const t=String(excerpt||'');
 const m=t.match(/\b(?:presented|awarded|held|took place|announced|given out)\b[^.]{0,60}?\bon\s+(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})\b/i)
  ||t.match(/\b(?:presented|awarded|held|took place|announced|given out)\b[^.]{0,60}?\bon\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),?\s+(\d{4})\b/i);
 if(!m)return false;
 const day=isNaN(+m[1])?+m[2]:+m[1],mon=MONTHS[(isNaN(+m[1])?m[1]:m[2]).toLowerCase()],yr=+m[3];
 return now-Date.UTC(yr,mon,day)>45*864e5;
}
const BAIT2=/(one dead|migrant boat|scores? \d+ points|win over|what (?:they|he|she) did next|couldn'?t tell|free to reveal|\d+-second rule|win every conversation|things .*never told|secret .*teachers|what happened next|you need to see|watch .*moment|caught on camera|rally for .*win|christmas win over|win over .*lakers|defeat(?:ed|s)? .*\b\d+-\d+\b|beat .*\b\d+-\d+\b)/i;
const LISTICLE=/(^\s*(\d+|ten|five|seven|nine)\b.*\b(things|ways|tips|reasons|facts|photos|officers|stories)\b|:\s*\d+\b.*\b(innovations|things|ways|tips|reasons|stories)\b|here are \d+|roundup|best of the year|year in review|most-read|top \d+ stories)/i;
const HARD_BLOCK=/\b(assassination|assassin|plot to kill|hamas|hezbollah|militants?|armed groups?|airstrikes?|missile strikes?|invasion|hostages?|war crimes?|genocide|ethnic cleansing|coup|murder\w*|shooting|stabbing|robbery|theft|fraud|corruption|rape|terror\w*|bomb\w*|crime|criminals?)\b|under protection over .* fears|assassination fears/i;
const ROUNDUP_EVERGREEN=/(weekly roundup|roundup of|more good news from this week|good news from this week|best good news worth|year in review|best of the year|ancient (?:scythia|egyptian|greek|roman)|herodotus|egyptian myths|myths cast|history of|historical (?:seers|priests|figures)|series brings .* perspectives|parenting coaches|expert explains|where to stay in|travel guide|things to do in|hotel .* resort|resort & spa)/i;
const NEGATIVE_FRAME=/\b(rage|fuming|controversial|howler|demands more|latest error|firing line|demands .* back|share of profits|winning the lottery|lotto winner|chikungunya)\b/i;
function isHardBlocked(title,excerpt){const t=(title||'')+' '+String(excerpt||'').slice(0,700);return HARD_BLOCK.test(t)||ROUNDUP_EVERGREEN.test(t)||NEGATIVE_FRAME.test(title||'')}
const GOOD=/\b(saved?|rescu\w+|recover\w+|restor\w+|protect\w+|breakthrough|discov\w+|first|record|wins?|won|award|help\w*|kindness|community|volunteer\w*|plant\w*|clean\w*|reunit\w+|adopt\w+|heal\w*|cure|treatment|solar|renewable|conservation|endangered|release[ds]?|return\w*|free[ds]?|builds?|built|opens?|opened|launches?|achiev\w+|milestone|hope|joy|celebrat\w+|donat\w+|gift\w*|support\w*|miracle|finally|inspir\w+|greener|retire\w*|mission|stitch\w*|powering|ban[sn]?|connects?|habitat|signed|signing|designed|glow\w*|lights?|schools?|homes?|water|forest|ocean|wildlife|species|bees?|farmers?|students?|children|kids|mother|father|grandmother|neighbours?|neighbors?|stranger|garden|library|museum|festival|music|art|dance|song|poem|photo|wedding|birthday|eradicate\w*|eliminat\w*|outliv\w*|brings back|sparked|movement|drops?|falls?|declin\w*|soap|teachers?|effect|gave|giving|millions|walking|athletes|phase out|protects|boost|wins|honou?r\w*|grant|funding for|reopens?|reviv\w+|thriving|flourish\w*|comeback|surviv\w+|hero\w*|generos\w*|compassion|friendship|together|united|peace|agreement to protect|village|glaciers?|charity|champion|ranking|protein|making new|new ones|outsell\w+|skyrocket\w+|literacy|sanitation|seaweed|animal welfare|breaks down|transform\w+ .* lives)\b/gi;
const CATS=[
 ['Breakthroughs',/\b(nuclear|geothermal|reactors?|scientists?|researchers?|research|study|breakthrough|discover\w*|vaccine|treatment|cure|spaceflight|space|nasa|telescope|technology|robot\w*|medicine|medical|health|startup|bone|jawbone|viking|subtitles?|hearing loss|soil test|malaria|eradicate\w*|cells?|device|invention|engineer\w*|mars|moon|astronaut\w*|ai model|battery|solar cell)\b/gi],
 ['Kindness',/\b(kindness|stranger|volunteer\w*|donat\w*|donor|gift\w*|helped|helping|rescu\w*|adopt(?:s|ed|ing|ion)|reunit\w*|charity|free meals?|free cuts?|shelter|signed back|deaf|toy drive|seniors?|support system|serving [\d,]+ free|barber|hospitali[sz]ed children|raise\w*|raised|raising|work for free|lost boy|found safe|chosen family|voicemails?|hero\w*|generos\w*|compassion)\b/gi],
 ['Planet',/\b(climate|forest|ocean|river|wildlife|species|conservation|solar|renewable|recycl\w*|trees?|coral|whale|birds?|animals?|cobra|snake|jaguar|bees?|habitat|environment|emissions?|garden|beach|park|wind farm|seaweed|packaging|soil|farm\w*|yield|mustard|hills?|sacred|protect\w*|animal welfare|electric vehicles?|ev boom|otters?|salmon|shark|tigers?|nature|peat reefs?|soap|cooking oil|safe water|sanitation|rooftop solar|seed banks?|poultry|agriculture|logging|raptors?|mangrove\w*|wetland\w*|reef|glaciers?|pollinat\w*|clean energy|microgrid)\b/gi],
 ['Community',/\b(community|communities|village|town|city|school|library|students|teachers|classrooms?|local|festival|museum|officers?|gram sabha|kindergarten\w*|streets?|primary students?|free lunch|literacy|election|campus|surveillance pricing|homes?|kitchen|housing|cooperative|toolkit|neighbours?|neighbors?)\b/gi],
 ['Culture & Joy',/\b(music|art|artist|film|book|dance|celebrat\w*|wedding|birthday|photo|pictures?|poet\w*|theatre|theater|song|singer|christmas|santa|dog|cat|puppy|kitten|soccer|athletes?|documentary|traditions|festival|choir|orchestra|northern lights|stockings?|ornaments?|contest|selfie|laughter|laugh)\b/gi],
];
function classify(title,excerpt){
 if(/\b(dragon boat|boat racing|festival|celebrations? bring|christmas celebrations|boxing day|st stephen)/i.test(title))return 'Culture & Joy';
 if(/\b(tuition-free|students to university|financial aid|free lunch|school meals?)\b/i.test(title))return 'Community';
 if(/\b(protect rare species|endangered species|phase out .* logging|native forest|king cobras?|protecting .* cobras?)\b/i.test(title))return 'Planet';
 if(/\b(eradicate malaria|malaria-free|vaccin\w*|scientists? discover)/i.test(title))return 'Breakthroughs';
 if(/\b(neighbor'?s dog|walk .* dog|kindness|toy drive|donates? .* items|collects and donates)/i.test(title))return 'Kindness';
 if(/\bmental[- ]health\b/i.test(title))return /\b(treatment|therapy|research|study|scientists?|breakthrough|medicine|device)\b/i.test(title+' '+excerpt)?'Breakthroughs':'Community';
 if(/\b(temporary protection|under \w+ protection|refugees?|asylum|health personnel|emergency response|public health|preparedness)\b/i.test(title))return 'Community';
 if(/\b(sub-zero|kashmir|glaciers?|water security)\b/i.test(title))return 'Planet';
 if(/\b(robot|startup|spaceflight|vaccine|telescope)\b/i.test(title))return 'Breakthroughs';
 if(/\b(sistine|murals?|new york jets|documentary|film festival|christmas traditions|walking soccer|soccer|football club|choir|orchestra|theatre|theater|museum exhibition|art exhibition)\b/i.test(title))return 'Culture & Joy';
 if(/\b(consulate|diplomat\w*|guest of honor|guest of honour|city council|town hall|public library|free lunch|school meals?)\b/i.test(title))return 'Community';
 if(/\b(listen again|music of|concert|pianist|choir|orchestra|bake|baking|ties knot|wedding|champion .*retire|badminton)\b/i.test(title))return 'Culture & Joy';
 if(/\b(hailed as heroes|heroes after rescuing|rescuing (?:a |the )?(?:woman|man|child|girl|boy|swimmer))\b/i.test(title))return 'Kindness';
 if(/\b(nature recover|clay pit|wildlife|hippo|gorillas?|dolphins?|otters?|salmon|conservation|forest|ocean|river|species|habitat|beach|park)\b/i.test(title))return 'Planet';
 if(/\b(rescuers?|emergency of|urges .*kindness|kitchen serving|free meals a day|community kitchen)\b/i.test(title))return 'Community';
 if(/\b(strangers?|volunteers?|donat\w+|toy drive|kindness|children'?s hospitals?|radio stations run by kids|chase down|stolen van|doctor .*save children)\b/i.test(title))return 'Kindness';
 if(/\b(latinas? .*congress|serve in congress|fields medal|mathematician)\b/i.test(title))return /medal|mathematician/i.test(title)?'Breakthroughs':'Community';
 if(/\b(king cobras?|animal welfare|wildlife|otters?|salmon|shark species|jaguar reserve|forest logging|mangroves?)\b/i.test(title))return 'Planet';
 let best='Good Things',bestScore=0;
 for(const [name,re] of CATS){
  const t=(title.match(re)||[]).length;
  const e=Math.min(2,(excerpt.match(re)||[]).length);
  const score=t*3+e;
  if(score>bestScore){bestScore=score;best=name}
 }
 return best;
}
// Gazetteer: [country, continent, lon, lat, pattern]. Title wins; a story
// naming several countries is honestly Global. Only real countries count
// toward the country total.
const PLACES=[
 ['Indonesia','Asia',107,-6,/indonesia|jakarta|bali|sumatra|java|borneo|kalimantan|sulawesi|papua|yalimo/i],
 ['India','Asia',78,21,/india|indian|odisha|delhi|mumbai|kerala|bengaluru|bangalore|punjab|maharashtra|himalaya|pune|gujarat|uttar pradesh|kashmir|chennai|kolkata|hyderabad|rajasthan|assam/i],
 ['Bhutan','Asia',90,27,/bhutan|buddhist kingdom/i],
 ['Singapore','Asia',104,1,/singapore/i],
 ['Bangladesh','Asia',90,24,/bangladesh|bangladeshi|dhaka/i],
 ['Syria','Asia',38,35,/syria|damascus/i],
 ['South Korea','Asia',128,37,/south korea|seoul|korea/i],
 ['Japan','Asia',138,37,/japan|tokyo|osaka|kyoto|hokkaido/i],
 ['Thailand','Asia',101,15,/thailand|bangkok/i],
 ['Palestine','Asia',35,32,/palestin\w*|gaza|west bank/i],
 ['Nepal','Asia',84,28,/nepal|kathmandu/i],
 ['Sri Lanka','Asia',81,8,/sri lanka|colombo/i],
 ['Vietnam','Asia',106,16,/vietnam|hanoi|saigon/i],
 ['Philippines','Asia',122,13,/philippines|manila|philippine/i],
 ['Malaysia','Asia',102,4,/malaysia|kuala lumpur|kedah/i],
 ['China','Asia',105,35,/china(?![- ]clay)|beijing|shanghai|chinese|yingrong|suying|guizhou|yunnan/i],
 ['Pakistan','Asia',70,30,/pakistan|karachi|lahore/i],
 ['Cambodia','Asia',105,12,/cambodia|phnom penh/i],
 ['Myanmar','Asia',96,22,/myanmar|burma/i],
 ['Taiwan','Asia',121,24,/taiwan|taipei/i],
 ['Israel','Asia',35,31,/israel|jerusalem|tel aviv/i],
 ['Turkey','Asia',35,39,/turkey|türkiye|istanbul|ankara/i],
 ['United Arab Emirates','Asia',54,24,/dubai|abu dhabi|emirates/i],
 ['Qatar','Asia',51,25,/qatar|doha/i],
 ['Saudi Arabia','Asia',45,24,/saudi/i],
 ['Iran','Asia',54,32,/iran|tehran/i],
 ['Iraq','Asia',44,33,/iraq|baghdad/i],
 ['Afghanistan','Asia',68,34,/afghanistan|kabul/i],
 ['Mongolia','Asia',105,47,/mongolia/i],
 ['United Kingdom','Europe',-2,54,/britain|british|england|scotland|wales|london|\buk\b|cornwall|yorkshire|devon|fleetwood|manchester|edinburgh|cardiff|belfast|chester zoo|cornish|cornwall|whitehaven|weston-super-mare|berrow|whipsnade/i],
 ['Ireland','Europe',-8,53,/ireland|irish|dublin/i],
 ['France','Europe',2,47,/france|paris|french/i],
 ['Germany','Europe',10,51,/germany|berlin|munich|german/i],
 ['Spain','Europe',-4,40,/(?<!port of )spain(?! and tobago)|madrid|barcelona|spanish(?! clay)/i],
 ['Italy','Europe',13,43,/italy|rome|milan|italian|galileo/i],
 ['Netherlands','Europe',6,52,/netherlands|amsterdam|dutch/i],
 ['Belgium','Europe',5,51,/belgium|brussels/i],
 ['Switzerland','Europe',8,47,/switzerland|zurich|geneva|swiss/i],
 ['Austria','Europe',14,48,/austria|vienna/i],
 ['Sweden','Europe',15,62,/sweden|stockholm|swedish/i],
 ['Norway','Europe',9,62,/norway|oslo|norwegian/i],
 ['Finland','Europe',26,64,/finland|helsinki|finnish/i],
 ['Denmark','Europe',10,56,/denmark|copenhagen|danish/i],
 ['Iceland','Europe',-19,65,/iceland|reykjavik/i],
 ['Portugal','Europe',-8,40,/portugal|lisbon|portuguese/i],
 ['Greece','Europe',22,39,/greece|athens|greek/i],
 ['Poland','Europe',19,52,/poland|warsaw|polish/i],
 ['Czechia','Europe',15,50,/czechia|prague|czech/i],
 ['Hungary','Europe',20,47,/hungary|budapest/i],
 ['Romania','Europe',25,46,/romania|bucharest/i],
 ['Bulgaria','Europe',26,43,/bulgaria|sofia/i],
 ['Croatia','Europe',16,45,/croatia|zagreb/i],
 ['Ukraine','Europe',32,49,/ukraine|kyiv|kiev/i],
 ['Estonia','Europe',25,59,/estonia|estonian|tallinn/i],
 ['Latvia','Europe',25,57,/latvia|latvian|riga|rīga/i],
 ['Lithuania','Europe',24,56,/lithuania|vilnius/i],
 ['United States','North America',-98,39,/united states|u\.s\.|america|new york|california|texas|texans?|florida|maryland|frederick|ohio|seattle|portland|arizona|los angeles|chicago|boston|denver|atlanta|houston|phoenix|las vegas|san francisco|washington,? d\.?c\.?|tennessee|north carolina|south carolina|georgia|virginia|colorado|oregon|washington state|pennsylvania|michigan|minnesota|wisconsin|illinois|nevada|utah|montana|alaska|hawaii|new mexico|oklahoma|kansas|nebraska|iowa|missouri|arkansas|louisiana|mississippi|alabama|kentucky|indiana|virginia beach|detroit|milwaukee|memphis|nashville|kansas city|st\. louis|pittsburgh|cleveland|cincinnati|columbus|charlotte|raleigh|richmond|baltimore|philadelphia|san diego|san jose|austin|dallas|sacramento|tucson|albuquerque|tulsa|omaha|wichita|boise|reno|spokane|tacoma|eugene|salem|bend|asheville|savannah|charleston|knoxville|lexington|louisville|grand rapids|sarasota|sloan kettering|ann arbor|madison|des moines|lincoln|fargo|sioux falls|billings|anchorage|honolulu|connecticut|vermont|maine|new hampshire|rhode island|delaware|new jersey|wyoming|idaho|south dakota|north dakota|west virginia|ucla|harvard|stanford|kansans?|new yorkers?|americans?|american history|congress|fda|u\.s\. congress|latinas? in congress/i],
 ['Canada','North America',-106,56,/canada|canadian|toronto|vancouver|montreal|nova scotia|british columbia|alberta|ontario|quebec|manitoba|saskatchewan|newfoundland|sudbury/i],
 ['Mexico','North America',-102,24,/mexico|mexican|mexico city/i],
 ['Guatemala','North America',-90,15,/guatemala/i],
 ['Costa Rica','North America',-84,10,/costa rica/i],
 ['Panama','North America',-80,9,/panama/i],
 ['Cuba','North America',-79,22,/cuba|havana/i],
 ['Jamaica','North America',-77,18,/jamaica/i],
 ['Trinidad and Tobago','North America',-61,10,/trinidad|tobago|port of spain/i],
 ['Brazil','South America',-52,-10,/brazil|brazilian|são paulo|sao paulo|rio de janeiro|amazon rainforest|amazon/i],
 ['Colombia','South America',-74,4,/colombia|colombian|bogot[aá]|medell[ií]n|orinoco/i],
 ['Peru','South America',-75,-9,/peru|lima|peruvian/i],
 ['Chile','South America',-71,-31,/chile|santiago/i],
 ['Argentina','South America',-64,-35,/argentina|buenos aires/i],
 ['Ecuador','South America',-78,-1,/ecuador|galapagos|galápagos/i],
 ['Bolivia','South America',-65,-17,/bolivia/i],
 ['Venezuela','South America',-66,7,/venezuela/i],
 ['Uruguay','South America',-56,-33,/uruguay|montevideo/i],
 ['DR Congo','Africa',23,-3,/congo|kinshasa/i],
 ['Kenya','Africa',38,1,/kenya|nairobi|kenyan/i],
 ['Nigeria','Africa',8,10,/nigeria|lagos|nigerian/i],
 ['Ghana','Africa',-1,8,/ghana|accra/i],
 ['Ethiopia','Africa',40,9,/ethiopia|addis ababa/i],
 ['South Africa','Africa',25,-29,/south africa|cape town|johannesburg/i],
 ['Tanzania','Africa',35,-6,/tanzania|serengeti/i],
 ['Uganda','Africa',32,1,/uganda|kampala/i],
 ['Rwanda','Africa',30,-2,/rwanda|kigali/i],
 ['Zambia','Africa',28,-14,/zambia|lusaka/i],
 ['Zimbabwe','Africa',30,-19,/zimbabwe|harare/i],
 ['Mozambique','Africa',35,-18,/mozambique/i],
 ['Madagascar','Africa',47,-19,/madagascar/i],
 ['Egypt','Africa',31,27,/egypt|cairo|egyptian/i],
 ['Morocco','Africa',-6,32,/morocco|marrakech/i],
 ['Senegal','Africa',-15,14,/senegal|dakar/i],
 ['Cameroon','Africa',12,6,/cameroon/i],
 ['Botswana','Africa',24,-22,/botswana/i],
 ['Namibia','Africa',17,-22,/namibia/i],
 ['Australia','Oceania',134,-25,/australia|australian|sydney|melbourne|brisbane|perth|adelaide|tasmania|queensland|new south wales|victoria state|darwin/i],
 ['New Zealand','Oceania',172,-42,/new zealand|auckland|wellington|christchurch|aotearoa/i],
 ['Fiji','Oceania',178,-18,/fiji/i],
 ['Papua New Guinea','Oceania',144,-7,/papua new guinea/i],
 ['Ivory Coast','Africa',-5,8,/côte d’ivoire|cote d'ivoire|ivory coast/i],
 ['Lebanon','Asia',36,34,/lebanon|beirut/i],
 ['Sierra Leone','Africa',-12,9,/sierra leone/i],
 ['Mali','Africa',-2,17,/mali|bamako/i],
 ['Burkina Faso','Africa',-2,12,/burkina faso/i],
];
function placeRe(pl){return new RegExp('(?<![a-zà-ÿ])(?:'+pl[4].source+')(?![a-zà-ÿ])','i')}
function placeOf(title,excerpt,src){
 const both=(title||'')+' '+(excerpt||'');
 // Denmark is also a beach town in Western Australia (WA), not the country.
 if(/\bdenmark\b/i.test(both)&&(/\bWA\b/.test(both)||/western australia|abc news/i.test(both))){
  const pl=PLACES.find(p=>p[0]==='Australia');return {place:pl[0],continent:pl[1],lon:pl[2],lat:pl[3],placeKind:'reported'}}
 const hits=[];
 for(const pl of PLACES){const m=title.match(placeRe(pl));if(m)hits.push({pl,at:m.index})}
 const distinct=[...new Set(hits.map(h=>h.pl[0]))];
 if(distinct.length>2)return {place:'Global',continent:'Global',lon:src.lon,lat:src.lat,placeKind:'global'};
 if(hits.length){const pl=hits.sort((a,b)=>a.at-b.at)[0].pl;return {place:pl[0],continent:pl[1],lon:pl[2],lat:pl[3],placeKind:'reported'}}
 let best=null;
 for(const pl of PLACES){const ms=[...String(excerpt||'').slice(0,240).matchAll(new RegExp(placeRe(pl).source,'gi'))];if(ms.length&&(!best||ms.length>best.n||(ms.length===best.n&&ms[0].index<best.at)))best={pl,at:ms[0].index,n:ms.length}}
 if(best)return {place:best.pl[0],continent:best.pl[1],lon:best.pl[2],lat:best.pl[3],placeKind:'reported'};
 // No publisher-home guessing: only a country named in the story counts.
 return {place:'Global',continent:'Global',lon:src.lon,lat:src.lat,placeKind:'global'};
}
function decode(s=''){let t=String(s);
 for(let i=0;i<3;i++){const before=t;
  t=t.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
   .replace(/&lt;/gi,'<').replace(/&gt;/gi,'>')
   .replace(/<[^>]+>/g,' ')
   .replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)))
   .replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n))
   .replace(/and#(\d+);/g,(_,n)=>String.fromCodePoint(+n))
   .replace(/&nbsp;/g,' ').replace(/&mdash;/g,'—').replace(/&ndash;/g,'–').replace(/&hellip;/g,'…').replace(/&rsquo;|&lsquo;/g,'’').replace(/&ldquo;|&rdquo;/g,'“')
   .replace(/&amp;#0?39;/g,"'").replace(/&amp;quot;/g,'"').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&apos;/g,"'");
  if(t===before)break}
 return t.replace(/\s+/g,' ').trim()}
function tag(x,n){const m=x.match(new RegExp('<'+n+'[^>]*>([\\s\\S]*?)</'+n+'>','i'));return m?decode(m[1]):''}
function rawTag(x,n){const m=x.match(new RegExp('<'+n+'[^>]*>([\\s\\S]*?)</'+n+'>','i'));return m?m[1]:''}
function atomLink(x){
 const links=[...x.matchAll(/<link[^>]+href="([^"]+)"[^>]*>/gi)];
 for(const m of links){if(!/rel="(self|alternate)"/i.test(m[0])||/rel="alternate"/i.test(m[0]))return decode(m[1])}
 return links.length?decode(links[0][1]):'';
}
function image(x){
 const cands=[...x.matchAll(/<media:(?:content|thumbnail)[^>]+url="([^"]+)"/gi),...x.matchAll(/<enclosure[^>]+url="([^"]+)"/gi),...x.matchAll(/<img[^>]+src="([^"]+)"/gi)];
 for(const m of cands){const u=decode(m[1]);if(/\.(jpe?g|png|webp|avif)(\?|$)/i.test(u)&&!/logo|icon|avatar|gravatar|emoji/i.test(u))return u}
 return ''}
function sentences(t){
 return (t.match(/[^.!?]+[.!?]+["'”)]?\s*/g)||[t]).map(s=>s.trim()).filter(Boolean);
}
// Whole summaries: keep complete sentences up to ~900 chars, never cut a
// sentence in half. The card shows the first two sentences in full and the
// rest expands in place.
function cleanSummary(t,title='',source=''){
 t=decode(t||'');
 // Publisher boilerplate is not summary: "Happy Eco News <title>
 // Reading Time: 3 minutes ..." and orphan trailing "Source" / "[...]".
 t=t.replace(/\breading time:\s*\d+\s*minutes?\b/gi,' ')
      .replace(/\s*\[\.\.\.\]\s*$/,'')
      .replace(/\s+source\s*$/i,'')
      .replace(/\s*source:\s+.*$/i,'').replace(/\s+well done\.?\s*$/i,'').replace(/\s*(read more|continue reading|the post .* appeared first|sign up for .*newsletter).*$/i,'').replace(/\b0\.\s+(?=[A-Z])/g,'').trim();
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 // Strip a leading "<Source> <title>" echo, exact or near-exact: some
 // publishers repeat the headline then continue in the same breath
 // ("... Forest Wins Protection After surveys..."), so match the title
 // word-by-word and drop that many words when most of it matches.
 for(let iter=0;iter<3;iter++)for(const prefix of [source+' '+title,title,source]){
  if(!prefix.trim())continue;
  const words=norm(prefix).split(' ').filter(w=>w.length>1);
  const xw=t.split(/\s+/);let n=0,xi=0;
  while(n<words.length&&xi<xw.length){
   const xwWord=norm(xw[xi]).split(' ').filter(w=>w.length>1)[0];
   if(!xwWord){xi++;continue}
   if(xwWord!==words[n])break;
   n++;xi++}
  if(words.length>2&&n>=Math.min(6,words.length)&&n>=Math.min(6,words.length)){
   t=xw.slice(xi).join(' ').replace(/^[\s:—-]+/,'').trim();break}
 }
 // Byline fragments the RSS cut in half: "munity Correspondent People...",
 // "Louise Hollie-Hayward, Disabilities Correspondent Jonathan...".
 t=t.replace(/^[^.]{0,70}?\b(?:Correspondent|Reporter|Editor)\s+(?=[A-Z](?:[a-z]|\s))/,'');
 // A summary starting mid-sentence/mid-word ("went to three initiatives...",
 // "orters from the Good News Room...") drops its broken first sentence.
 if(/^[a-zà-ÿ]/.test(t)){const cut=t.indexOf('. ');
  if(cut>0&&cut<260&&t.length-cut>35)t=t.slice(cut+2).trim()}
 t=t.replace(/^(by )?[A-Z][A-Z .&'-]{8,60}?(?=[A-Z][a-z])/,'')
    .replace(/^by [a-z .&'-]{3,60}?(?=[A-Z][a-z])/i,'').trim();
 return t.replace(/\s+([,.!?;:])/g,'$1').replace(/(\d)\.\s+(\d)/g,'$1.$2').replace(/\(\+0\.\s*$/,'').replace(/\s+/g,' ').trim();
}
function summaryOf(x,title='',source=''){
 let t=cleanSummary(tag(x,'description')||tag(x,'summary'),title,source);
 const full=cleanSummary(rawTag(x,'content:encoded')||rawTag(x,'content'),title,source);
 if(full.length>t.length)t=full;
 if(!t)return '';
 const sents=sentences(t).filter(x=>!/^(this story is part|this article (was|is)|in today'?s edition|editor'?s note)/i.test(x));let out='';
 for(const s of sents){if(out&&out.length+s.length>900)break;out+=(out?' ':'')+s;if(out.length>=700)break}
 if(out&&!/[.!?…]["'”)]?$/.test(out)){const cut=Math.max(out.lastIndexOf('. '),out.lastIndexOf('! '),out.lastIndexOf('? '));
  if(cut>120)out=out.slice(0,cut+1);else out=out.slice(0,out.lastIndexOf(' ')).trim()+'…'}
 // Final fragment guard, whichever RSS field won: a byline cut in half or
 // a summary starting mid-sentence never reaches the card.
 out=out.replace(/^[^.]{0,70}?\b(?:Correspondent|Reporter|Editor)\s+(?=[A-Z](?:[a-z]|\s))/,'');
 if(/^[a-zà-ÿ]/.test(out)){const cut=out.indexOf('. ');
  if(cut>0&&out.length-cut>35)out=out.slice(cut+2).trim();
  else out=out.charAt(0).toUpperCase()+out.slice(1)}
 if(out)return out;
 // One very long sentence: cut at a word boundary and say so with an
 // ellipsis instead of leaving a mid-word / mid-thought orphan.
 const cut=t.slice(0,900);return cut.slice(0,cut.lastIndexOf(' ')).trim()+'…';
}
function leadOf(summary){
 const sents=sentences(summary);let out='';
 for(const s of sents){if(out&&out.length+s.length>340)break;out+=(out?' ':'')+s;if(out.length>=220)break}
 if(out&&out.length<=420)return out;
 const cut=(out||summary).slice(0,340);return cut.slice(0,cut.lastIndexOf(' ')).trim()+'…';
}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)}
// One event, one card: paraphrased reports of the same happening must
// merge into the first card as corroboration, never sit beside it as a
// second card. Distinct stories that merely share a country, category
// or season word (two Christmas celebrations in two countries) stay apart.
const TOPIC_STOP=new Set('this that with from after their about more good news week first world people says said will would could into over under than then them they were been being have has had not but for and the a an in on of to at by as is are was it its his her he she we you our out up new'.split(' '));
function topicStem(w){return w.replace(/(ing|edly|edly|ed|es|s)$/,'').replace(/ies$/,'y')}
function topicTokens(text){return new Set(String(text||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').split(' ').filter(w=>w.length>3&&!TOPIC_STOP.has(w)).map(topicStem).filter(w=>w.length>2))}
function topicEntities(title){return new Set((String(title||'').match(/\b[A-Z][a-z]{2,}(?:\s[A-Z][a-z]{2,})?\b/g)||[]).map(x=>x.toLowerCase()).filter(x=>!['the','this','how','why','after','first','good','news'].includes(x)))}
function topicNumbers(text){return new Set((String(text||'').match(/\d[\d,]*/g)||[]).map(x=>x.replace(/,/g,'')))}
function sameTopic(a,b){
 if(!a||!b)return false;
 const at=topicTokens(a.title),bt=topicTokens(b.title);
 const shared=[...at].filter(w=>bt.has(w)).length;
 const containment=shared/Math.max(1,Math.min(at.size,bt.size));
 if(shared>=3&&containment>=0.5)return true;
 const ae=topicEntities(a.title),be=topicEntities(b.title);
 const sharedEnt=[...ae].filter(w=>be.has(w)).length;
 if(sharedEnt>=2&&shared>=2)return true;
 const samePlace=a.place&&b.place&&a.place===b.place&&a.place!=='Global';
 const an=topicNumbers(a.title+' '+(a.excerpt||'')),bn=topicNumbers(b.title+' '+(b.excerpt||''));
 const sharedNum=[...an].filter(w=>bn.has(w)&&w.length>=2).length;
 if(samePlace&&sharedNum>=1&&shared>=2)return true;
 const ax=topicTokens((a.title||'')+' '+String(a.excerpt||'').slice(0,300));
 const bx=topicTokens((b.title||'')+' '+String(b.excerpt||'').slice(0,300));
 const sharedX=[...ax].filter(w=>bx.has(w)).length;
 if(sharedX>=7&&sharedX/Math.max(1,Math.min(ax.size,bx.size))>=0.45&&(samePlace||sharedEnt>=1))return true;
 return false;
}
async function fetchText(url,ms=8000){
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),ms);
 try{const r=await fetch(url,{signal:ctl.signal,headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/3.0; +poidh 1627 good-news feed)','accept':'application/rss+xml,application/atom+xml,application/xml,text/html;q=0.8','cache-control':'no-cache'}});
  if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()}
 finally{clearTimeout(t)}}
async function fetchSource(src){
 try{const xml=await fetchText(src.url);
  let blocks=[...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].map(m=>m[0]);
  let atom=false;
  if(!blocks.length){blocks=[...xml.matchAll(/<entry[\s>][\s\S]*?<\/entry>/gi)].map(m=>m[0]);atom=true}
  return {src,ok:true,items:blocks.map(x=>({title:tag(x,'title'),
   link:atom?atomLink(x):tag(x,'link'),
   date:tag(x,'pubDate')||tag(x,'dc:date')||tag(x,'published')||tag(x,'updated'),
   excerpt:summaryOf(x,tag(x,'title'),src.name),image:image(x)}))};
 }catch(e){return {src,ok:false,error:String(e.message||e),items:[]}}}
// Publishers whose RSS carries no photo: borrow the article's own og:image,
// with bounded concurrency so we never hammer a newsroom.
const _imageCache=new Map();
async function fillImages(stories){
 for(const s of stories){if(!s.image&&_imageCache.has(s.link))s.image=_imageCache.get(s.link)}
 const need=stories.filter(s=>!s.image||(s.summary||'').length<40);let i=0;
 async function worker(){
  while(i<need.length){const s=need[i++];
   try{const html=await fetchText(s.link,5000);
    const m=html.match(/property=["']og:image(?::url)?["'][^>]+content=["']([^"']+)["']/i)
      ||html.match(/content=["']([^"']+)["'][^>]+property=["']og:image(?::url)?["']/i)
      ||html.match(/name=["']twitter:image(?::src)?["'][^>]+content=["']([^"']+)["']/i)
      ||html.match(/<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i)
      ||html.match(/"image"\s*:\s*(?:\[\s*)?"(https?:[^"]+\.(?:jpe?g|png|webp)[^"]*)"/i)
      ||html.match(/"image"\s*:\s*\{[^}]*"url"\s*:\s*"(https?:[^"]+)"/i)
      ||html.match(/<img[^>]+(?:data-src|data-lazy-src|src)=["']([^"']+\.(?:jpe?g|png|webp)[^"']*)["']/i);
    if(m&&!s.image){let u=decode(m[1]);try{u=new URL(u,s.link).href}catch{}
     if(!/logo|icon|avatar|gravatar/i.test(u)){s.image=u;_imageCache.set(s.link,u);/* image fetch success must not move ranking or the frozen edition */}}
    if((s.summary||'').length<40){
     const dm=html.match(/property=["']og:description["'][^>]+content=["']([^"']+)["']/i)||html.match(/content=["']([^"']+)["'][^>]+property=["']og:description["']/i)||html.match(/name=["']description["'][^>]+content=["']([^"']+)["']/i);
     if(dm){const desc=cleanSummary(dm[1],s.title,s.source);if(desc.length>(s.summary||'').length){s.summary=desc;s.excerpt=leadOf(desc)}}}
   }catch{}}
 }
 await Promise.race([Promise.all(Array.from({length:Math.min(30,need.length)},worker)),new Promise(r=>setTimeout(r,22000))]);
}
// Live 24/7 refresh: a feed snapshot is fresh for 60 seconds. After that
// the next request serves the last good snapshot instantly while one
// background rebuild re-reads all publishers (stale-while-revalidate), so
// visitors never wait on 54 RSS feeds and newsrooms are read at most about
// once a minute per warm instance, never once a second.
const CACHE_TTL_MS=60*1000;
let _cache=null,_cacheAt=0,_refreshing=null,_editionCache={date:'',ids:[]};
const _checks=[];
function recordCheck(result,ok,total,keptLastGood){const entry={checkedAt:new Date().toISOString(),builtAt:result.generatedAt||null,count:result.count||0,sourcesOk:ok,sourcesTotal:total,newestStoryAt:result.newestStoryAt||null,editionDate:result.editionDate||null,keptLastGood:!!keptLastGood};_checks.push(entry);while(_checks.length>5)_checks.shift();result.checks=[..._checks].reverse();return result}
function refreshFeed(){
 if(_refreshing)return _refreshing;
 _refreshing=buildFeedFresh()
  .then(result=>{
   const ok=result.sources.filter(x=>x.ok).length;
   const oldOk=_cache?_cache.sources.filter(x=>x.ok).length:0;
   if(_cache&&result.count>0&&(result.count<_cache.count*.65||ok<oldOk*.65)){
    // A partial publisher outage must never replace a good snapshot with
    // a thin one. Keep serving the last good feed and retry soon. The
    // check itself is still recorded, honestly labelled.
    _cacheAt=Date.now()-30000;return recordCheck(_cache,ok,result.sources.length,true);
   }
   _cache=result;_cacheAt=Date.now();return recordCheck(result,ok,result.sources.length,false)})
  .finally(()=>{_refreshing=null});
 return _refreshing;
}
async function buildFeed(){
 const age=Date.now()-_cacheAt;
 // Start the next rebuild early (a full 54-source build takes ~30s) so a
 // fresh snapshot is ready roughly every minute, while readers always
 // get the last good snapshot instantly.
 if(_cache&&age>=35*1000&&age<CACHE_TTL_MS)refreshFeed().catch(()=>{});
 if(_cache&&age<CACHE_TTL_MS)return _cache;
 // Past 60s, await the rebuild: serverless instances can freeze a
 // background promise after responding, so stale-forever is possible if
 // we only fire-and-forget. The CDN stale-while-revalidate window keeps
 // readers instant while this one revalidating request does the work.
 return refreshFeed();
}
async function buildFeedFresh(){
 const results=new Array(SOURCES.length);let nextSource=0;
 async function sourceWorker(){while(nextSource<SOURCES.length){const i=nextSource++;results[i]=await fetchSource(SOURCES[i])}}
 await Promise.all(Array.from({length:16},sourceWorker));
 // One gentle retry, in parallel, for publishers that timed out under load.
 await Promise.all(results.map(async(r,i)=>{if(!r.ok){const retry=await fetchSource(r.src);if(retry.ok)results[i]=retry}}));
 const now=Date.now(),stories=[],allCandidates=[],rejected=[];const seen=new Set();const seenTitles=[];const seenSummaries=new Set();const seenLinks=new Set();const storyByKey=new Map();let rejectedTotal=0;
 const reasonCounts={};
 for(const {src,items} of results){const rejBefore=rejected.length;const candidates=[];
  for(const it of items){
   const title=it.title,link=it.link;let reason='';
   const ts=Date.parse(it.date);const ageDays=isNaN(ts)?999:(now-ts)/864e5;
   let host='';try{host=new URL(link).hostname.replace(/^www\./,'')}catch{}
   if(!title||!link)reason='missing title or source link';
   else if(!(host===src.domain||host.endsWith('.'+src.domain)))reason='link leaves publisher domain';
   else if(ageDays>FRESH_DAYS||ageDays<-1)reason='outside '+FRESH_DAYS+'-day freshness window';
   else if(/horoscope|good news in history|annual report|quote of the day|christmas greetings|podcast transcript/i.test(title))reason='not a reported story (horoscope, history note or housekeeping)';
   else if((/what gift|gift guide|watch list|movies to watch|gifts to bring|shop now|discount|coupon|deal of|sponsored|giveaway|lottery|lotto|jackpot|casino|betting/i.test(title)&&!/world champion|championship/i.test(title))||COMMERCIAL.test(title))reason='shopping, sales or prize bait';
   else if(isHardBlocked(title,it.excerpt))reason='conflict, threat, crime, roundup or evergreen history, not a fresh good outcome';
   else if(isDeathStory(title,it.excerpt)||isNegativeSummary(title,it.excerpt))reason='death or missing-person story, not good news';
   else if(isHeavyStory(title,it.excerpt))reason='heavy background (death, displacement, crisis or melting ice), not a light good-news story';
   else if(staleEvent(it.excerpt,now))reason='outside '+FRESH_DAYS+'-day freshness window';
   else if(((BAD.test(title)&&!/world champion|championship|miracle|finally retire/i.test(title))||NEGWIRE.test(title)||(NEGLEAK.test(title)&&!RESCUEOK.test(title)))&&!/stages a comeback|comeback after|recover\w+ after|restor\w+ after/i.test(title))reason='doom, outrage or negative framing';
   else if(LISTICLE.test(title)||BAIT2.test(title))reason='listicle, not a reported outcome';
   else if(src.tier==='wire'?!STRONG.test(title):!new RegExp(GOOD.source,'i').test(title))reason='no clear good outcome in the headline';
   const key=title.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
   const sumKey=(it.excerpt||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().slice(0,240);
   let duplicateOf=null;
   if(!reason&&(seen.has(key)||seenLinks.has(link)))duplicateOf=storyByKey.get(key)||null;
   if(!reason&&sumKey.length>120&&seenSummaries.has(sumKey))duplicateOf=storyByKey.get('sum:'+sumKey)||duplicateOf;
   const plEarly=placeOf(title,it.excerpt,src);
   if(!reason&&!duplicateOf){
    const probe={title,excerpt:it.excerpt,place:plEarly.place,placeKind:plEarly.placeKind};
    for(const prev of seenTitles){if(sameTopic(probe,prev)){duplicateOf=prev.story;break}}}
   if(!reason&&duplicateOf){
     if(duplicateOf.source!==src.name&&!(duplicateOf.alsoReportedBy||[]).some(x=>x.source===src.name)){
       duplicateOf.alsoReportedBy=[...(duplicateOf.alsoReportedBy||[]),{source:src.name,host,link}].slice(0,4);
       duplicateOf.score=Math.min(100,duplicateOf.score+3);
     }
     reason='duplicate story';
   } else if(!reason&&(seen.has(key)||seenLinks.has(link)||(sumKey.length>120&&seenSummaries.has(sumKey)))) reason='duplicate story';
   if(reason){rejectedTotal++;reasonCounts[reason]=(reasonCounts[reason]||0)+1;
    if(rejected.length-rejBefore<6&&title)rejected.push({title,source:src.name,reason});
    continue}
   seen.add(key);seenLinks.add(link);if(sumKey.length>120)seenSummaries.add(sumKey);
   const cat=classify(title,'');
   if(src.tier==='wire'&&cat==='Good Things'){rejectedTotal++;reasonCounts['no clear good outcome in the headline']=(reasonCounts['no clear good outcome in the headline']||0)+1;if(rejected.length-rejBefore<6&&title)rejected.push({title,source:src.name,reason:'no clear good outcome in the headline'});continue}
   const pl=plEarly;
   const signals=(title.match(GOOD)||[]).length;
   const score=Math.min(100,Math.round(34+Math.min(24,signals*5)+(it.image?12:0)+Math.max(0,22-ageDays*0.9)+(it.excerpt.length>200?6:it.excerpt.length>90?3:0)));
   const candidate={id:hash(link),title,link,source:src.name,host,date:new Date(ts).toISOString(),
    ageHours:Math.max(0,Math.round((now-ts)/36e5)),excerpt:leadOf(it.excerpt),summary:it.excerpt,
    image:it.image.replace('fit-in/1280x960','fit-in/800x600'),editionPhoto:!!it.image,stableRank:signals*5+(it.image?12:0)+(it.excerpt.length>200?6:it.excerpt.length>90?3:0),category:cat,
    place:pl.place,continent:pl.continent,lon:pl.lon,lat:pl.lat,placeKind:pl.placeKind,score,editionCategory:cat,editionPlace:pl.place,
    gates:['Original publisher link ('+host+')','Published '+new Date(ts).toISOString().slice(0,10)+', inside '+FRESH_DAYS+' days','Clear good outcome in the headline','No doom, outrage, sales or bait framing','Not a duplicate of another story'],alsoReportedBy:[]};
   candidates.push(candidate);storyByKey.set(key,candidate);if(sumKey.length>120)storyByKey.set('sum:'+sumKey,candidate);seenTitles.push({title,excerpt:it.excerpt,place:pl.place,placeKind:pl.placeKind,story:candidate,key});
  }
  // Rank before the per-publisher cap, so a busy newsroom's best stories
  // win the slots instead of whichever happened to be first in the feed.
  candidates.sort((a,b)=>b.stableRank-a.stableRank||new Date(b.date)-new Date(a.date)||a.id.localeCompare(b.id));
  allCandidates.push(...candidates);
  stories.push(...candidates.slice(0,src.cap||14));
 }
 stories.sort((a,b)=>b.score-a.score||new Date(b.date)-new Date(a.date));
 await fillImages(stories);
 stories.sort((a,b)=>b.score-a.score||new Date(b.date)-new Date(a.date));
 const countries=[...new Set(stories.filter(s=>s.placeKind!=='global').map(s=>s.place))].sort();
 const continents=[...new Set(stories.filter(s=>s.continent!=='Global').map(s=>s.continent))].sort();
 const editionDate=editionDateFor();
 // Edition pool is every candidate BEFORE the per-publisher cap, ranked
 // only on title/date/source fields, so cap churn or late summary/image
 // enrichment on another instance cannot flip Greece to the US mid-day.
 let edition=morningEdition(allCandidates.length?allCandidates:stories,editionDate);
 if(_editionCache.date===editionDate&&_editionCache.ids.length===5){
  const kept=_editionCache.ids.map(id=>allCandidates.find(x=>x.id===id)||stories.find(x=>x.id===id)).filter(Boolean);
  if(kept.length===5)edition=kept;
  else if(kept.length>=3){const fill=edition.filter(x=>!kept.some(k=>k.id===x.id));edition=[...kept,...fill].slice(0,5)}
 }
 edition=[...edition].sort((a,b)=>b.lon-a.lon||a.id.localeCompare(b.id));
 for(const e of edition)if(!stories.some(x=>x.id===e.id))stories.push(e);
 // Edition cards must not sit photo-less because their candidate was
 // outside the per-publisher cap when fillImages ran: borrow the
 // article's own og:image for any edition story still missing one.
 await fillImages(edition);
 const editionIds=edition.map(x=>x.id);
 if(editionIds.length===5)_editionCache={date:editionDate,ids:editionIds};
 const newestStoryAt=stories.length?stories.map(s=>s.date).sort().slice(-1)[0]:null;
 return {generatedAt:new Date().toISOString(),refreshIntervalSeconds:60,newestStoryAt,
  storiesLast24h:stories.filter(s=>now-new Date(s.date).getTime()<=864e5).length,
  version:hash(stories.map(x=>[x.id,x.title,x.date,x.image,x.category,x.place,x.placeKind,x.score,x.excerpt,x.summary,(x.alsoReportedBy||[]).length].join(':')).join(',')+'|'+editionIds.join(',')+'|'+rejectedTotal+'|'+JSON.stringify(reasonCounts)),editionDate,editionNumber:editionNumberFor(editionDate),reportedCountryCount:new Set(stories.filter(s=>s.placeKind==='reported').map(s=>s.place)).size,publisherBaseCountryCount:new Set(stories.filter(s=>s.placeKind==='publisher-base').map(s=>s.place)).size,publisherOnlyCountryCount:countries.filter(c=>!stories.some(s=>s.place===c&&s.placeKind==='reported')).length,corroboratedCount:stories.filter(s=>(s.alsoReportedBy||[]).length).length,
  count:stories.length,
  countryCount:countries.length,countries,continentCount:continents.length,continents,
  withPhoto:stories.filter(s=>s.image).length,
  sources:results.map(r=>({name:r.src.name,ok:r.ok,tier:r.src.tier,region:r.src.region,error:r.ok?null:'unavailable',kept:stories.filter(s=>s.source===r.src.name).length})),
  rejectedCount:rejectedTotal,rejectedReasons:reasonCounts,rejected,editionIds,stories};
}
// The morning edition is frozen for the UTC date: only stories published
// before that date began can enter it, and ranking uses age at midnight.
// Fresh stories still land in Latest arrivals all day; tomorrow's edition
// is the one they can join. That makes the ritual and its share card stable.
function editionDateFor(date=new Date()){return date.toISOString().slice(0,10)}
function editionNumberFor(dateStr){const start=Date.parse('2026-12-21T00:00:00Z');const day=Date.parse(dateStr+'T00:00:00Z');return Math.max(1,Math.floor((day-start)/864e5)+1)}
function morningEdition(stories,dateStr=editionDateFor()){
 const cutoff=Date.parse(dateStr+'T00:00:00Z');
 const ageAtCutoff=s=>Math.max(0,(cutoff-Date.parse(s.date))/36e5);
 const hasPhoto=s=>s.editionPhoto!==undefined?s.editionPhoto:!!s.image;
 const animalCommunity=s=>/\b(dog|cat|puppy|kitten|dolphins?|otters?|salmon|gorillas?|hippo|wildlife|species|cobras?|community|village|neighbours?|neighbors?|kindergarten|students|families)\b/i.test(s.title);
 const weak=/warming winters|rewriting the script|\burges\b|amid .*recovery|beneficiaries|philanthropic|foundation|group rallies|corporate|\bcampaign\b|viral video|lottery|lotto|can'?t heal|howler|rage|controversial/i;
 const signals=s=>(s.title.match(GOOD)||[]).length;
 const rank=s=>signals(s)*6+(ageAtCutoff(s)<=12?18:ageAtCutoff(s)<=24?8:-8)-Math.max(0,ageAtCutoff(s)-24)*.8
  +(s.placeKind==='reported'?10:-14)+(hasPhoto(s)?8:-20)+(animalCommunity(s)?6:0)
  -((s.excerpt||'').length<70?18:0)-(weak.test(s.title)?30:0)-(/^(how|why)\b/i.test(s.title)?10:0)-(/\?$/.test(s.title)?6:0)-(/upworthy/i.test(s.source)?10:0);
 // Fail closed: max 36h at the UTC cutoff, no old-story fallback, no
 // roundup/evergreen/conflict leak, excerpt must carry a real summary.
 const pool=stories.filter(s=>s.title.length>=12&&Date.parse(s.date)<cutoff&&ageAtCutoff(s)<=36
  &&!/^\d+\s*[:.]/i.test(s.title)&&!isHardBlocked(s.title,s.excerpt)
  &&(s.excerpt||'').length>=70&&s.category!=='Good Things')
  .sort((a,b)=>rank(b)-rank(a)||a.id.localeCompare(b.id)).slice(0,20);
 if(pool.length<=5)return [...pool].sort((a,b)=>b.lon-a.lon||a.id.localeCompare(b.id));
 let best=null,bestScore=-Infinity;
 const comboScore=c=>{
  const countries=new Set(c.filter(x=>x.placeKind==='reported').map(x=>x.place));
  const cats=new Set(c.map(x=>x.category));const conts=new Set(c.filter(x=>x.continent!=='Global').map(x=>x.continent));
  const srcs=new Set(c.map(x=>x.source));
  if(srcs.size<5)return -Infinity;
  for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)if(sameTopic(c[i],c[j]))return -Infinity;
  let score=c.reduce((n,x)=>n+rank(x),0)+countries.size*16+cats.size*12+conts.size*5
   +c.filter(x=>ageAtCutoff(x)<=12).length*7+(c.some(animalCommunity)?12:-25)
   -(5-cats.size)*10-(5-countries.size)*14;
  if(countries.size>=5)score+=25; if(cats.size>=4)score+=20;
  return score};
 for(let a=0;a<pool.length;a++)for(let b=a+1;b<pool.length;b++)for(let c=b+1;c<pool.length;c++)
  for(let d=c+1;d<pool.length;d++)for(let e=d+1;e<pool.length;e++){
   const combo=[pool[a],pool[b],pool[c],pool[d],pool[e]];const score=comboScore(combo);
   if(score>bestScore){bestScore=score;best=combo}}
 return [...best].sort((a,b)=>b.lon-a.lon||a.id.localeCompare(b.id));
}
module.exports={buildFeed,sameTopic,topicTokens,isHardBlocked,isDeathStory,isNegativeSummary,isHeavyStory,staleEvent,morningEdition,editionDateFor,editionNumberFor,SOURCES,FRESH_DAYS,classify,placeOf,decode,cleanSummary,summaryOf,leadOf};
