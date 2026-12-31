// THE JOKES. This is the only file you need to edit to change them.
//
// Each line is one pair:
//   id    short name for the link, letters and dashes, never reuse one
//   lib   how a liberal says it
//   con   how a conservative says it
//   both  what they both meant
//   tags  extra words people might type to find it (optional)
//
// House rules: poke both sides evenly, no real people's names, no real tragedies.

window.PHRASES = [
  { topic: "Money", pairs: [
    { id: "plumber-taxes", lib: "Billionaires should pay their fair share.", con: "Why's my plumber paying more taxes than a guy with a rocket?", both: "The tax code has a favorite child, and it isn't you.", tags: "tax rich wealth irs" },
    { id: "hardware-stores", lib: "We need to break up corporate monopolies.", con: "This town used to have four hardware stores.", both: "You miss the guy who knew where the hinges were.", tags: "big business antitrust merger monopoly" },
    { id: "right-to-repair", lib: "I support right to repair legislation.", con: "It's my tractor and I'll fix it with my own damn wrench.", both: "You bought it. It should be yours.", tags: "fix broken phone warranty" },
    { id: "sandwich", lib: "This is late-stage capitalism.", con: "Fourteen dollars for a sandwich?!", both: "Lunch costs too much.", tags: "inflation prices groceries expensive food cost economy" },
    { id: "one-job", lib: "Workers deserve a living wage.", con: "A man used to be able to buy a truck with one job.", both: "The paycheck should cover the month.", tags: "pay salary minimum work jobs" },
    { id: "landlord-boat", lib: "We need rent control.", con: "The landlord hasn't fixed my sink, but he sure fixed his boat.", both: "The rent is too high.", tags: "housing rent landlords apartment house afford affordable" },
    { id: "bag-of-air", lib: "Shrinkflation is corporate greed.", con: "I paid six bucks for a bag of air.", both: "Put the chips back in the chip bag.", tags: "chips groceries smaller" },
    { id: "one-star", lib: "I left a one-star review.", con: "The free market will sort it out.", both: "You're going to complain and then go back next week.", tags: "market capitalism regulation business" },
  ]},
  { topic: "Government", pairs: [
    { id: "warrant", lib: "We must protect our civil liberties.", con: "Come back with a warrant.", both: "Nobody gets to go through your stuff.", tags: "police rights freedom constitution search" },
    { id: "all-crooks", lib: "We need to get money out of politics.", con: "They're all crooks.", both: "Nobody who texts you for ten dollars is your friend.", tags: "politicians congress corruption lobbyists donors elections vote" },
    { id: "pothole", lib: "Decades of underinvestment have left our infrastructure crumbling.", con: "That pothole ate my tire.", both: "Fix the road.", tags: "roads bridges potholes street car" },
    { id: "folder", lib: "I believe in participatory local democracy.", con: "I'm going down to that board meeting, and I'm bringing a folder.", both: "You have three minutes at the microphone and you'll use nine.", tags: "school city council meeting local government" },
    { id: "take-a-number", lib: "Public agencies need adequate funding.", con: "I took a number at the DMV on Tuesday. It's Thursday.", both: "Open a second window.", tags: "dmv line wait bureaucracy government" },
    { id: "mattress", lib: "Big Tech surveillance is a threat to privacy.", con: "I said 'mattress' one time and now my phone won't shut up about it.", both: "The phone is listening.", tags: "facebook ads data tracking spying internet ai" },
    { id: "ambulance", lib: "Healthcare is a human right.", con: "Four grand for an ambulance? I'd have driven myself.", both: "Getting sick shouldn't cost a car.", tags: "health insurance hospital doctor medical bill" },
    { id: "guy-with-a-van", lib: "Big Pharma puts profits over patients.", con: "Same pill's nine bucks in Canada, and I know a guy with a van.", both: "Medicine costs too much.", tags: "drugs prescription medicine pharmacy insulin" },
    { id: "chain-store", lib: "Our neighborhood is no place for a big-box store.", con: "I support local control.", both: "You both signed the same petition.", tags: "zoning development walmart states rights" },
  ]},
  { topic: "Home", pairs: [
    { id: "tread", lib: "Please respect my boundaries.", con: "Don't tread on me.", both: "Back up a little.", tags: "boundary snake flag space" },
    { id: "safe-space", lib: "This is a safe space.", con: "This is private property.", both: "Knock first.", tags: "trespassing sign land" },
    { id: "barn-raising", lib: "We're organizing a mutual aid network.", con: "Dale's barn fell down, so we're all going over Saturday.", both: "Somebody needs a hand. Bring gloves.", tags: "help community neighbors volunteer" },
    { id: "butter-tub", lib: "I'm living a zero-waste lifestyle.", con: "Don't you throw out that butter tub.", both: "There has never once been butter in that tub.", tags: "recycle reuse recycling plastic trash waste" },
    { id: "good-coat", lib: "I only buy secondhand to fight fast fashion.", con: "This coat's got another twenty years in it.", both: "New clothes are a scam.", tags: "thrift clothes shopping used" },
    { id: "solar", lib: "We went solar to reduce our footprint.", con: "The power company's not getting one more dime out of me.", both: "You have both shown a guest the meter.", tags: "energy electric panels climate green power" },
    { id: "beans", lib: "I keep an emergency preparedness kit.", con: "There's nine months of beans in the basement.", both: "You own eleven flashlights and none of them work.", tags: "prepper apocalypse doomsday supplies" },
    { id: "ladder", lib: "I'm a founding member of our tool library.", con: "Which one of you has my ladder?", both: "It's been at Steve's since June.", tags: "borrow tools sharing socialism share" },
    { id: "collection", lib: "I took one pottery class, and now I own thirty mugs.", con: "I'm exercising my Second Amendment rights.", both: "You're running out of shelf, and your spouse has noticed.", tags: "guns gun 2a second amendment firearms control" },
    { id: "homeschool", lib: "We're on the waitlist for a nature-based preschool.", con: "We homeschool.", both: "Your kid knows a lot about owls.", tags: "school education kids children teachers" },
  ]},
  { topic: "Food", pairs: [
    { id: "guy-for-beef", lib: "I try to eat local.", con: "I got a guy for beef.", both: "You'll tell people about it whether they ask or not.", tags: "farmers farm market meat buy american" },
    { id: "supper", lib: "It's a farm-to-table concept.", con: "It's supper.", both: "It's ready. Sit down.", tags: "dinner restaurant" },
    { id: "zucchini", lib: "We joined a community-supported agriculture program.", con: "Somebody left zucchini on my porch again.", both: "Nobody needs this much zucchini.", tags: "csa vegetables garden" },
    { id: "pickles", lib: "I've been getting really into fermentation.", con: "Grandma made pickles.", both: "There are too many jars.", tags: "kombucha kimchi canning" },
    { id: "chickens", lib: "I only buy pasture-raised eggs.", con: "I have chickens.", both: "You know a chicken by name.", tags: "egg organic free range" },
    { id: "sourdough", lib: "I bake my own sourdough and only listen to vinyl.", con: "I believe in traditional values.", both: "You were born in the wrong decade and you'd like to discuss it.", tags: "tradition old fashioned family bread" },
    { id: "ingredients", lib: "I avoid ultra-processed foods.", con: "If I can't pronounce it, I'm not eating it.", both: "You both had gas station nachos on Friday.", tags: "chemicals seed oils additives organic healthy" },
  ]},
  { topic: "Outdoors", pairs: [
    { id: "ducks", lib: "We have to protect our wetlands.", con: "You pave that marsh, where do the ducks go?", both: "Leave the marsh alone.", tags: "environment conservation nature hunting wildlife epa" },
    { id: "deer-stand", lib: "I practice mindfulness in nature.", con: "I'm in the deer stand. Don't call.", both: "You sat quietly in the woods and didn't get a deer.", tags: "meditation hunting woods peace quiet" },
    { id: "trout", lib: "Clean water is a basic right.", con: "Dump that upstream of my trout and we're gonna have words.", both: "Don't put stuff in the river.", tags: "pollution river lake fishing environment" },
    { id: "quit-mowing", lib: "I planted a native pollinator garden.", con: "I quit mowing back there.", both: "The bees think you're great.", tags: "lawn bees grass yard" },
    { id: "december-golf", lib: "The climate crisis is already here.", con: "I golfed in December and I didn't care for it.", both: "The weather's gotten weird.", tags: "global warming change weather winter hot snow" },
    { id: "walk", lib: "I tried forest bathing.", con: "I went for a walk.", both: "You feel better now.", tags: "exercise hiking trees" },
  ]},
  { topic: "Feelings", pairs: [
    { id: "garage", lib: "I'm prioritizing self-care tonight.", con: "I'll be in the garage.", both: "Nobody talk to me for an hour.", tags: "alone tired stress relax" },
    { id: "firewood", lib: "My therapist says I avoid conflict.", con: "I've been restacking the firewood since your mother called.", both: "You do not want to talk about it.", tags: "therapy fight argue family marriage mental health" },
    { id: "get-in-the-truck", lib: "I'm here to hold space for you.", con: "Get in the truck. We'll drive around.", both: "I love you and I don't know what to say.", tags: "sad lonely support listen" },
    { id: "aint-right", lib: "That's deeply problematic.", con: "Well, that ain't right.", both: "That ain't right.", tags: "wrong bad offensive cancel woke" },
    { id: "creek", lib: "The universe has a plan.", con: "Lord willing and the creek don't rise.", both: "You have no idea what's going to happen.", tags: "god faith religion church hope pray prayer" },
    { id: "own-research", lib: "I heard a really good podcast about this.", con: "I did my own research.", both: "It was the same podcast.", tags: "science news experts facts media" },
    { id: "tv-news", lib: "Corporate media consolidation is hurting journalism.", con: "I don't believe a word on that TV.", both: "The TV has been on since 2009.", tags: "news fake mainstream press reporters" },
    { id: "streetlights", lib: "We're limiting screen time and encouraging unstructured play.", con: "Go outside and don't come back till the streetlights are on.", both: "Mom needs the house for an hour.", tags: "kids children phones parenting tablet" },
    { id: "pie", lib: "I think we should honor each other's perspectives.", con: "Who wants pie?", both: "Please, not at dinner.", tags: "thanksgiving politics argue agree disagree unity divided" },
  ]},
];

// Used when someone types something we have no joke for: words get swapped one
// at a time. [liberal word, conservative word]
window.WORDS = [
  ["oat milk latte", "black coffee"], ["latte", "gas station coffee"], ["electric car", "truck"], ["subaru", "truck"], ["bike", "four-wheeler"],
  ["partner", "wife"], ["folks", "y'all"], ["everyone", "everybody and their brother"], ["problematic", "not right"], ["toxic", "a real piece of work"],
  ["community", "town"], ["public transit", "a ride from my cousin"], ["farmers market", "Dale's truck bed"], ["charcuterie", "meat and cheese"],
  ["brunch", "breakfast"], ["dinner", "supper"], ["dog", "good boy"], ["rescue dog", "huntin' dog"], ["therapist", "bartender"], ["yoga", "stretchin'"],
  ["hiking", "huntin'"], ["camping", "deer camp"], ["tofu", "venison"], ["quinoa", "potatoes"], ["ipa", "light beer"], ["wine", "beer"],
  ["concert", "tractor pull"], ["nonprofit", "church"], ["protest", "tailgate"], ["podcast", "AM radio"], ["tote bag", "cooler"], ["sandals", "boots"],
  ["government", "the feds"], ["wealthy", "big shot"], ["billionaires", "big shots"], ["corporations", "the big guys"], ["systemic", "all over the place"],
  ["very", "damn"], ["amazing", "not bad"], ["great", "pretty good"], ["excited", "not complaining"], ["devastated", "a little put out"],
  ["apartment", "place in town"], ["garden", "back forty"], ["friends", "buddies"], ["friend", "buddy"], ["hello", "howdy"],
];

// Shown when even the word swap finds nothing. Keep these neutral: people can
// type anything, so a shrug should never sound like agreeing with it.
window.SHRUGS = {
  lib: ["Can you say more about that?", "I'd want to read more before I respond to that.", "There's a lot to unpack there."],
  con: ["Come again?", "Run that by me one more time.", "Never heard anybody put it that way."],
};
