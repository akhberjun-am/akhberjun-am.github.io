// Solar and lunar elements and perturbations: Paul Schlyter,
// https://www.stjarnhimlen.se/comp/ppcomp.html
// Rise and set of the upper limb with standard refraction: USNO,
// https://aa.usno.navy.mil/faq/RST_defs
const DAY = 86_400_000;
const LUNAR_EPOCH = Date.UTC(1999, 11, 31);
const SIDEREAL_EPOCH = Date.UTC(2000, 0, 1, 12);
const RADIANS = Math.PI / 180;
const SOLAR_AU = 149_597_870.7 / 6378.137; // Earth equatorial radii
const LUNAR_RADIUS = 1737.4 / 6378.137;
const STANDARD_REFRACTION = 34 / 60 * RADIANS;
const SCAN_STEP = 120_000;
const MIN_DATE = "1900-01-01";
const MAX_DATE = "2100-12-31";
const PRIMARY_PHASES = ["new", "firstQuarter", "full", "lastQuarter"];
const BETWEEN_PHASES = ["waxingCrescent", "waxingGibbous", "waningGibbous", "waningCrescent"];
const formatters = new Map();

const sin = (degrees) => Math.sin(degrees * RADIANS);
const cos = (degrees) => Math.cos(degrees * RADIANS);
const wrap = (degrees) => ((degrees % 360) + 360) % 360;

function localClock(timeZone) {
  if (typeof timeZone !== "string" || !timeZone) throw new RangeError("Choose a valid time zone.");
  if (!formatters.has(timeZone)) {
    formatters.set(timeZone, new Intl.DateTimeFormat("en-US-u-ca-iso8601-nu-latn", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }));
  }
  return formatters.get(timeZone);
}

function clockParts(clock, instant) {
  return Object.fromEntries(clock.formatToParts(instant).map(({ type, value }) => [type, value]));
}

export function todayAt(timeZone, now = new Date()) {
  const { year, month, day } = clockParts(localClock(timeZone), now);
  return `${year}-${month}-${day}`;
}

function wallTime(clock, instant) {
  const { year, month, day, hour, minute, second } = clockParts(clock, instant);
  return Date.UTC(+year, +month - 1, +day, +hour, +minute, +second);
}

// Convert the selected city's civil clock to UTC, allowing midnight to be skipped.
function firstLocalInstant(clock, target) {
  let lower = target - 1.5 * DAY;
  let upper = target + 1.5 * DAY;
  while (upper - lower > 1000) {
    const middle = Math.floor((lower + upper) / 2000) * 1000;
    if (wallTime(clock, middle) < target) lower = middle;
    else upper = middle;
  }
  return upper;
}

function orbit(meanAnomaly, eccentricity, radius = 1) {
  const mean = wrap(meanAnomaly) * RADIANS;
  let anomaly = mean;
  for (let iteration = 0; iteration < 4; iteration += 1) {
    anomaly -= (anomaly - eccentricity * Math.sin(anomaly) - mean) / (1 - eccentricity * Math.cos(anomaly));
  }
  const x = Math.cos(anomaly) - eccentricity;
  const y = Math.sqrt(1 - eccentricity ** 2) * Math.sin(anomaly);
  return { anomaly: Math.atan2(y, x) / RADIANS, distance: radius * Math.hypot(x, y) };
}

function ecliptic(instant) {
  const days = (instant - LUNAR_EPOCH) / DAY;
  const sunMean = 356.047 + 0.9856002585 * days;
  const sunPerihelion = 282.9404 + 0.0000470935 * days;
  const sun = orbit(sunMean, 0.016709 - 1.151e-9 * days, SOLAR_AU);
  const sunLongitude = sun.anomaly + sunPerihelion;

  const node = 125.1228 - 0.0529538083 * days;
  const periapsis = 318.0634 + 0.1643573223 * days;
  const moonMean = 115.3654 + 13.0649929509 * days;
  const moon = orbit(moonMean, 0.0549, 60.2666);
  const inclination = 5.1454;
  const argument = moon.anomaly + periapsis;
  const coordinateX = cos(argument);
  const coordinateY = sin(argument) * cos(inclination);
  let moonLongitude = node + Math.atan2(coordinateY, coordinateX) / RADIANS;
  let moonLatitude = Math.asin(sin(argument) * sin(inclination)) / RADIANS;

  const latitudeArgument = moonMean + periapsis;
  const elongationMean = latitudeArgument + node - sunMean - sunPerihelion;
  const variation = 2 * elongationMean;
  const evection = moonMean - variation;
  moonLongitude += -1.274 * sin(evection) + 0.658 * sin(variation) - 0.186 * sin(sunMean)
    - 0.059 * sin(2 * moonMean - variation) - 0.057 * sin(evection + sunMean)
    + 0.053 * sin(moonMean + variation) + 0.046 * sin(variation - sunMean)
    + 0.041 * sin(moonMean - sunMean) - 0.035 * sin(elongationMean)
    - 0.031 * sin(moonMean + sunMean) - 0.015 * sin(2 * latitudeArgument - variation)
    + 0.011 * sin(moonMean - 2 * variation);
  moonLatitude += -0.173 * sin(latitudeArgument - variation)
    - 0.055 * sin(evection - latitudeArgument) - 0.046 * sin(evection + latitudeArgument)
    + 0.033 * sin(latitudeArgument + variation) + 0.017 * sin(2 * moonMean + latitudeArgument);
  const distance = moon.distance - 0.58 * cos(evection) - 0.46 * cos(variation);

  return {
    moonLongitude,
    moonLatitude,
    distance,
    sunDistance: sun.distance,
    moonFromSun: wrap(moonLongitude - sunLongitude),
    obliquity: 23.4393 - 3.563e-7 * days,
  };
}

function illuminatedPercent({ moonFromSun, moonLatitude, distance, sunDistance }) {
  const skyAngleCos = cos(moonFromSun) * cos(moonLatitude);
  const transverse = sunDistance * Math.sqrt(Math.max(0, 1 - skyAngleCos ** 2));
  const longitudinal = distance - sunDistance * skyAngleCos;
  return 50 * (1 + longitudinal / Math.hypot(longitudinal, transverse));
}

function phaseForDate(start, end, noonPosition) {
  const departure = ecliptic(start).moonFromSun;
  const arrival = departure + wrap(ecliptic(end).moonFromSun - departure);
  const nextPrimary = Math.ceil(departure / 90);
  return nextPrimary * 90 < arrival
    ? PRIMARY_PHASES[nextPrimary % PRIMARY_PHASES.length]
    : BETWEEN_PHASES[Math.floor(noonPosition.moonFromSun / 90)];
}

function localUpperLimb(instant, observer) {
  const { moonLongitude, moonLatitude, distance: geocentricDistance, obliquity } = ecliptic(instant);
  const horizontal = geocentricDistance * cos(moonLatitude);
  const x = horizontal * cos(moonLongitude);
  const yEcliptic = horizontal * sin(moonLongitude);
  const zEcliptic = geocentricDistance * sin(moonLatitude);
  const y = yEcliptic * cos(obliquity) - zEcliptic * sin(obliquity);
  const z = yEcliptic * sin(obliquity) + zEcliptic * cos(obliquity);
  const days = (instant - SIDEREAL_EPOCH) / DAY;
  const centuries = days / 36525;
  const sidereal = 280.46061837 + 360.98564736629 * days
    + 0.000387933 * centuries ** 2 - centuries ** 3 / 38710000 + observer.longitude;
  const radial = cos(sidereal) * x + sin(sidereal) * y - observer.radial;
  const transverse = -sin(sidereal) * x + cos(sidereal) * y;
  const axial = z - observer.axial;
  const distance = Math.hypot(radial, transverse, axial);
  const vertical = observer.cosLatitude * radial + observer.sinLatitude * axial;
  const north = observer.cosLatitude * axial - observer.sinLatitude * radial;
  const altitude = Math.atan2(vertical, Math.hypot(transverse, north));
  return altitude + Math.asin(LUNAR_RADIUS / distance) + STANDARD_REFRACTION;
}

function observerAt(latitude, longitude) {
  const sinLatitude = sin(latitude);
  const cosLatitude = cos(latitude);
  const eccentricitySquared = 0.00669437999014; // WGS84 ellipsoid
  const radius = 1 / Math.sqrt(1 - eccentricitySquared * sinLatitude ** 2);
  return {
    longitude,
    sinLatitude,
    cosLatitude,
    radial: radius * cosLatitude,
    axial: radius * (1 - eccentricitySquared) * sinLatitude,
  };
}

function crossingTime(observer, start, end, rising) {
  while (end - start > 1000) {
    const middle = (start + end) / 2;
    if ((localUpperLimb(middle, observer) >= 0) === rising) end = middle;
    else start = middle;
  }
  return new Date((start + end) / 2);
}

function riseAndSet(start, end, observer) {
  let before = start - 1000;
  let previousAbove = localUpperLimb(before, observer) >= 0;
  const rises = [];
  const sets = [];
  while (before < end) {
    const after = Math.min(before + SCAN_STEP, end);
    const above = localUpperLimb(after, observer) >= 0;
    if (above !== previousAbove) {
      const event = crossingTime(observer, before, after, above);
      if (event.getTime() >= start && event.getTime() < end) {
        (above ? rises : sets).push(event);
      }
    }
    before = after;
    previousAbove = above;
  }
  return { rises, sets, rise: rises[0] ?? null, set: sets[0] ?? null };
}

export function calculateMoon({ date, latitude, longitude, timeZone }) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < MIN_DATE || date > MAX_DATE) {
    throw new RangeError("Choose a supported calendar date.");
  }
  const nominalDate = Date.parse(`${date}T00:00:00Z`);
  if (!Number.isFinite(nominalDate) || new Date(nominalDate).toISOString().slice(0, 10) !== date) {
    throw new RangeError("Choose a valid calendar date.");
  }
  if (!Number.isFinite(latitude) || Math.abs(latitude) > 90
    || !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
    throw new RangeError("Choose valid observer coordinates.");
  }
  const clock = localClock(timeZone);
  const start = firstLocalInstant(clock, nominalDate);
  const end = firstLocalInstant(clock, nominalDate + DAY);
  if (start >= end || todayAt(timeZone, start) !== date) {
    throw new RangeError("This calendar date does not occur in the selected time zone.");
  }
  const noon = firstLocalInstant(clock, nominalDate + DAY / 2);
  const observedAt = new Date(noon);
  const position = ecliptic(noon);
  return {
    phase: phaseForDate(start, end, position),
    waxing: position.moonFromSun < 180,
    illumination: illuminatedPercent(position),
    ...riseAndSet(start, end, observerAt(latitude, longitude)),
    observedAt,
  };
}
