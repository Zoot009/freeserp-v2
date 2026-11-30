/**
 * Does a keyword look like a local search ("dentist in Mumbai", "plumber near
 * me")? Those are decided as much by the Google Maps pack as by the blue links,
 * so the checker suggests a Maps ranking check for them.
 *
 * A phrase list plus a city list, matched as whole words. Deliberately no
 * "in <anything>" rule: "seo in 2026" and "jobs in marketing" are not local.
 * ponytail: fixed list of major cities (India first, our main market); a small
 * town is missed until it is added here.
 */

const LOCAL_PHRASES = [
  "near me",
  "nearby",
  "near by",
  "nearest",
  "close to me",
  "around me",
  "in my area",
  "open now",
];

const CITIES = [
  // India
  "mumbai", "delhi", "new delhi", "bangalore", "bengaluru", "hyderabad", "chennai", "kolkata", "pune",
  "ahmedabad", "jaipur", "surat", "lucknow", "kanpur", "nagpur", "indore", "thane", "bhopal",
  "visakhapatnam", "vizag", "patna", "vadodara", "ghaziabad", "ludhiana", "agra", "nashik", "faridabad",
  "meerut", "rajkot", "varanasi", "srinagar", "aurangabad", "amritsar", "navi mumbai", "allahabad",
  "prayagraj", "ranchi", "howrah", "coimbatore", "jabalpur", "gwalior", "vijayawada", "jodhpur",
  "madurai", "raipur", "kota", "guwahati", "chandigarh", "mysore", "mysuru", "gurgaon", "gurugram",
  "noida", "kochi", "cochin", "thiruvananthapuram", "trivandrum", "bhubaneswar", "dehradun", "mangalore",
  "goa", "panaji", "udaipur", "nellore", "tiruchirappalli", "trichy", "salem", "kolhapur", "ajmer",
  // United States
  "new york", "nyc", "los angeles", "chicago", "houston", "phoenix", "philadelphia", "san antonio",
  "san diego", "dallas", "san jose", "austin", "jacksonville", "fort worth", "columbus", "charlotte",
  "san francisco", "indianapolis", "seattle", "denver", "washington dc", "boston", "nashville",
  "detroit", "portland", "las vegas", "memphis", "louisville", "baltimore", "milwaukee", "albuquerque",
  "tucson", "fresno", "sacramento", "atlanta", "miami", "orlando", "tampa", "minneapolis", "cleveland",
  "pittsburgh", "st louis", "kansas city", "raleigh", "new orleans", "salt lake city", "brooklyn", "queens",
  // United Kingdom & Ireland
  "london", "manchester", "birmingham", "leeds", "glasgow", "liverpool", "edinburgh", "bristol",
  "sheffield", "newcastle", "nottingham", "leicester", "cardiff", "belfast", "brighton", "southampton",
  "oxford", "cambridge", "dublin", "cork",
  // Canada, Australia, New Zealand
  "toronto", "montreal", "vancouver", "calgary", "edmonton", "ottawa", "winnipeg", "mississauga",
  "sydney", "melbourne", "brisbane", "perth", "adelaide", "gold coast", "canberra", "auckland", "wellington",
  // Middle East, Asia, Africa, Europe
  "dubai", "abu dhabi", "sharjah", "doha", "riyadh", "jeddah", "muscat", "kuwait city", "manama",
  "singapore", "kuala lumpur", "jakarta", "manila", "bangkok", "hong kong", "tokyo", "seoul",
  "karachi", "lahore", "islamabad", "dhaka", "kathmandu", "colombo",
  "lagos", "nairobi", "johannesburg", "cape town", "cairo",
  "paris", "berlin", "madrid", "barcelona", "rome", "milan", "amsterdam", "brussels", "vienna",
  "zurich", "lisbon", "stockholm", "copenhagen", "oslo", "warsaw", "prague", "athens", "istanbul",
];

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Longest first, so "new delhi" wins over "delhi" in what gets reported.
const TERMS = [...LOCAL_PHRASES, ...CITIES].sort((a, b) => b.length - a.length);
const PATTERN = new RegExp(`(?:^|[^a-z0-9])(${TERMS.map(escape).join("|")})(?=$|[^a-z0-9])`);

/** The matched city or phrase ("mumbai", "near me"), or null for a non-local keyword. */
export function localIntent(keyword: string): string | null {
  const normalized = keyword.toLowerCase().replace(/[’']/g, "").replace(/\s+/g, " ").trim();
  return normalized.match(PATTERN)?.[1] ?? null;
}

/** Whether the match is a city (for the copy) rather than a "near me" phrase. */
export function isCity(term: string): boolean {
  return CITIES.includes(term);
}
