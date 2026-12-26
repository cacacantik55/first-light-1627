const assert=require('assert');
const {morningEdition,editionNumberFor,classify,placeOf,decode,cleanSummary,leadOf,isDeathStory}=require('./api/_lib');
const day='2026-12-26';
const mk=(i,date,source,category,place,lon)=>({id:String(i),title:'Good thing '+i,date,source,category,place,placeKind:'reported',continent:'Asia',lon,lat:0,image:'https://example.com/x.jpg',summary:'x'.repeat(80),excerpt:'x'.repeat(80),score:90-i,alsoReportedBy:[]});
const stories=[
 mk(1,'2026-12-25T20:00:00Z','A','Planet','Japan',138),
 mk(2,'2026-12-25T19:00:00Z','B','Kindness','India',78),
 mk(3,'2026-12-25T18:00:00Z','C','Community','Kenya',37),
 mk(4,'2026-12-25T17:00:00Z','D','Breakthroughs','France',2),
 mk(5,'2026-12-25T16:00:00Z','E','Culture & Joy','Brazil',-52),
 mk(6,'2026-12-26T01:00:00Z','F','Planet','Fiji',178),
];
const ed=morningEdition(stories,day);
assert.strictEqual(ed.length,5);
assert.ok(!ed.some(s=>s.id==='6'),'today story must not move frozen edition');
assert.deepStrictEqual(ed.map(s=>s.place),['Japan','India','Kenya','France','Brazil']);
assert.strictEqual(editionNumberFor('2026-12-21'),1);
assert.strictEqual(decode('<p>Tom &amp; Jerry</p>'),'Tom & Jerry');
assert.ok(placeOf('A village in Kenya celebrates','',null).place==='Kenya');
assert.ok(classify('Volunteers rescue stranded dolphins',''));
const src={region:'Global',lon:0,lat:0};
assert.strictEqual(placeOf('Grandfather wins in Trinidad','PORT OF SPAIN, Trinidad',src).place,'Trinidad and Tobago');
assert.strictEqual(placeOf('Caring for a Cornish clay pit','former china-clay site in Cornwall',src).place,'United Kingdom');
assert.strictEqual(placeOf('Built by Galileo: telescope words','discovered in the National Archives of Spain',src).place,'Italy');
// Frozen: live score / corroboration / late photo must not move the five.
const mutated=stories.map(s=>({...s,score:1,alsoReportedBy:[{source:'X'}],image:'',editionPhoto:true}));
assert.deepStrictEqual(morningEdition(mutated,day).map(s=>s.id),ed.map(s=>s.id));
// Summary boilerplate + orphan meta stripped.
assert.strictEqual(cleanSummary('Happy Eco News A Forest Wins Protection Reading Time: 3 minutes After surveys, the forest is protected. Source','A Forest Wins Protection','Happy Eco News'),'After surveys, the forest is protected.');
assert.ok(!/Reading Time/.test(cleanSummary('Reading Time: 6 minutes Real summary here.','T','S')));
assert.ok(leadOf('word '.repeat(200)).endsWith('…'));
console.log('First Light tests passed: frozen edition, east-west order, decode, place (incl. Port of Spain / china-clay / Galileo), classify');
// V16: summary must not repeat the headline, edition must not use old stories.
assert.strictEqual(cleanSummary('Delacour Langur Conservation Gets a Boost as One Vietnamese Forest Wins Protection After surveys, the forest is protected.','Delacour’s Langur Conservation Gets a Boost as One Vietnamese Forest Wins Protection','Happy Eco News'),'After surveys, the forest is protected.');
const oldPool=[...stories.slice(0,5),mk(9,'2026-11-27T00:00:00Z','Afghanistan','Planet','Afghanistan',68)];
assert.ok(!morningEdition(oldPool,day).some(s=>s.id==='9'),'30-day-old story must not enter while-you-slept edition');
console.log('V16 tests passed: summary title echo stripped, old story excluded from edition');

// V17: death/missing-person stories never pass as good news, alive rescues do.
assert.ok(isDeathStory('Body recovered off Cape Town beach after Saudi student goes missing','Police divers have recovered a body believed to be that of a student.'));
assert.ok(isDeathStory('Missing swimmer found dead',''));
assert.ok(!isDeathStory('Missing Grandfather With Alzheimer’s Found More Than 100 Miles Away Playing Piano','He was found safe.'));
assert.ok(!isDeathStory('Key Missing Link Now Connects Jaguar Habitat',''));
assert.ok(!isDeathStory('Species recovered after conservation work','The population recovered.'));
console.log('V17 tests passed: death gate blocks body-recovered, alive-found still passes');

// V18: hero-adjacent audit leftovers.
const {isNegativeSummary,staleEvent}=require('./api/_lib');
assert.ok(isNegativeSummary('Scientists discover a hidden threat to narwhals',''));
assert.ok(isNegativeSummary('Cooking oil becomes soap','The crash killed 47 people and spilled oil.'));
assert.ok(!isNegativeSummary('Family hears late father voice','Gordon died before it aired.'));
assert.ok(staleEvent('Awards were presented on 26 August 2026 to three projects.',Date.parse('2026-12-26')));
assert.ok(!staleEvent('Awards were presented on 20 December 2026.',Date.parse('2026-12-26')));
assert.strictEqual(placeOf('Boys rescue woman from Denmark beach','off a WA tourist town',src).place,'Australia');
assert.strictEqual(placeOf('32,000 Ukrainians currently under Latvian protection','fled Ukraine, held protection in Latvia',src).place,'Latvia');
assert.strictEqual(classify('32,000 Ukrainians currently under Latvian protection',''),'Community');
assert.strictEqual(classify('Jakarta readies health personnel for emergency response',''),'Community');
assert.ok(cleanSummary('munity Correspondent People are invited. More here.','T','S').startsWith('People are invited'));
assert.ok(cleanSummary('went to three initiatives in Brazil. Awards were presented in August to three large projects.','T','S').startsWith('Awards were presented'));
console.log('V18 tests passed: threat/killed summary gate, stale award, Denmark WA, Ukrainians/Jakarta category, summary fragments');


// V19: heavy background and category audit leftovers.
const {isHeavyStory}=require('./api/_lib');
assert.ok(isHeavyStory('Village celebrates new clinic','The clinic opened after three deaths in the district.'));
assert.ok(isHeavyStory('Children return to school','They had lived in a refugee camp after being forced to flee.'));
assert.ok(isHeavyStory('New support line opens','It responds to a mental health crisis among teenagers.'));
assert.ok(isHeavyStory('Glaciers are making new ones','Elsewhere, glaciers are melting and retreating.'));
assert.ok(!isHeavyStory('Glaciers are making new ones','New glaciers are growing in the cold valley.'));
assert.ok(!isHeavyStory('Family hears late father voice','Her late father died before it aired.'));
assert.strictEqual(classify('School mental health support helps students',''),'Community');
assert.strictEqual(classify('New mental health treatment helps patients','researchers tested the therapy'),'Breakthroughs');
assert.strictEqual(classify('Glaciers are making new ones',''),'Planet');
assert.strictEqual(classify('Refugees granted protection and school places',''),'Community');
console.log('V19 tests passed: heavy death/refugee/mental-health/glacier gate and categories');

// V20: heavy audit stories out, Kindness/category and kept-out reasons fixed.
assert.ok(isHeavyStory('Three Inmates Rush Into Burning Home to Rescue 2 Children',''));
assert.ok(isHeavyStory('Stranger Rents Home for Girl Paralyzed in Accident',''));
assert.ok(isHeavyStory('Orphaned Hippo Rescued in Kenya','Found beside his mother’s body.'));
assert.ok(isHeavyStory('‘Tatas for Toys’ strippers break own record',''));
assert.ok(isHeavyStory('South Sudanese refugee honoured as Poet of the Year','living in a refugee camp'));
assert.ok(isHeavyStory('Congo’s endangered gorillas get a ray of hope','taken from her family and sold into the illegal wildlife trade'));
assert.ok(!isHeavyStory('Refugees granted protection and school places',''));
assert.strictEqual(classify('LISTEN AGAIN: Music of Johann Gottfried Müthel, Rīga’s adoptive son',''),'Culture & Joy');
assert.strictEqual(classify('Caring for Ennals Pool: What a Former Cornish Clay Pit Taught Us About Helping Nature Recover',''),'Planet');
assert.strictEqual(classify('How This Bengaluru Mother Gets Her Kids to Bake and Celebrate Christmas',''),'Culture & Joy');
assert.strictEqual(classify('Volunteers rescue stranded dolphins',''),'Planet');
console.log('V20 tests passed: inmates/paralyzed/orphaned/strippers/refugee/gorilla heavy gate, Kindness fixes');

// V21 contributor audit: war backgrounds out, clear positives in.
assert.ok(isHeavyStory('Christians return to village','During Syria’s nearly 14-year civil war, the area was controlled by armed groups.'));
assert.ok(isHeavyStory('Protection extended','Citizens fled Russia’s war of aggression.'));
assert.ok(isHeavyStory('Farmers helped at border','They cross with an armed escort beside the border fence.'));
assert.ok(!isHeavyStory('Warm welcome returns','Neighbours award a warm welcome to new families.'));
console.log('V21 tests passed: war/armed heavy gate');
// V22: edition quality, Riga geo, Denmark fragment, rescue category.
assert.strictEqual(placeOf('Music of Riga’s adoptive son','moved to Rīga from his native Germany in 1753',src).place,'Latvia');
assert.strictEqual(classify('Boys hailed as heroes after rescuing woman from Denmark beach',''),'Kindness');
assert.ok(!/Source:|Well done/.test(cleanSummary('When friends spotted a woman struggling. Source: Boys hailed as heroes – ABC News Well done.','Boys hailed as heroes','Not All News Is Bad')));
const weakPool=[...stories.slice(0,5),{...mk(7,'2026-12-25T21:00:00Z','G','Planet','United States',-98),title:'Christmastown warming winters are rewriting the script'}];
assert.ok(!morningEdition(weakPool,day).some(s=>s.id==='7'),'weak warming story must not enter edition');
console.log('V22 tests passed: edition quality, Riga, Denmark fragment, rescue category');
