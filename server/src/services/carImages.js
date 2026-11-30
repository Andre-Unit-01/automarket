const WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";

// IMPORTANT: Replace this with your real contact email.
const WIKIMEDIA_USER_AGENT =
  "AutoMarket/1.0 (contact: andrelashmeade@gmail.com)";

const EXCLUDED_WORDS = [
  "logo",
  "diagram",
  "drawing",
  "blueprint",
  "icon",
  "symbol",
  "map",
  "poster",
  "advertisement",
  "interior",
  "engine",
  "wheel",
  "badge",
  "emblem",
];

// Pause between API requests.
function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

// Determine how long Wikimedia asks us to wait before retrying.
function getRetryDelay(retryAfter) {
  if (!retryAfter) {
    return 5000;
  }

  // Retry-After can contain a number of seconds.
  const seconds = Number(retryAfter);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  // It can also contain an HTTP date.
  const retryDate = Date.parse(retryAfter);

  if (!Number.isNaN(retryDate)) {
    return Math.max(0, retryDate - Date.now());
  }

  return 5000;
}

// Send a documented Wikimedia Action API request.
async function requestWikimedia(parameters) {
  const url = new URL(WIKIMEDIA_API);

  // Add the API parameters to the request URL.
  for (const [key, value] of Object.entries(parameters)) {
    url.searchParams.set(key, String(value));
  }

  // Try up to three times when Wikimedia rate-limits the request.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await wait(1200);

    const response = await fetch(url, {
      headers: {
        "User-Agent": WIKIMEDIA_USER_AGENT,
      },
    });

    if (response.ok) {
      const result = await response.json();

      // Handle errors returned inside a successful HTTP response.
      if (result.error) {
        throw new Error(
          `Wikimedia API error: ${result.error.info || result.error.code}`,
        );
      }

      return result;
    }

    // Respect Wikimedia's retry instructions for rate limits
    // and temporary service errors.
    const shouldRetry =
      (response.status === 429 || response.status === 503) && attempt < 2;

    if (shouldRetry) {
      const retryAfter = response.headers.get("Retry-After");
      const delay = getRetryDelay(retryAfter);

      console.warn(
        `Wikimedia returned ${response.status}. Retrying after ${delay}ms.`,
      );

      await wait(delay);
      continue;
    }

    throw new Error(
      `Wikimedia API error: ${response.status} ${response.statusText}`,
    );
  }

  throw new Error("Wikimedia API request failed after multiple attempts.");
}

// Normalize text so punctuation and spacing do not affect matching.
function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .replaceAll("-", " ")
    .replaceAll("_", " ")
    .replaceAll("/", " ")
    .replaceAll(".", " ")
    .replaceAll(":", " ")
    .replaceAll("(", " ")
    .replaceAll(")", " ")
    .replaceAll(",", " ")
    .split(" ")
    .filter(Boolean)
    .join(" ");
}

// Check whether a filename contains the vehicle year.
// This also supports abbreviated year ranges such as 1972-73.
function hasYearMatch(titleWords, year) {
  const yearNumber = Number(year);

  if (!Number.isInteger(yearNumber)) {
    return false;
  }

  const fullYear = String(yearNumber);

  // Check for an exact year first.
  if (titleWords.includes(fullYear)) {
    return true;
  }

  const previousYear = String(yearNumber - 1);
  const shortYear = fullYear.slice(-2);

  // For example, 1972-73 becomes "1972 73" after normalization.
  return titleWords.includes(previousYear) && titleWords.includes(shortYear);
}

// Search Wikimedia Commons for photographs of a specific vehicle.
export async function getVehicleImage(vehicle) {
  // Search broadly using the manufacturer and model.
  // The year will be used later to rank the returned filenames.
  const searchTerm = `${vehicle.make} ${vehicle.model}`;

  // Use the documented Search generator with image information.
  const searchResult = await requestWikimedia({
    action: "query",
    generator: "search",
    gsrsearch: searchTerm,
    gsrnamespace: 6,
    gsrlimit: 30,
    prop: "imageinfo",
    iiprop: "url|mime",
    iiurlwidth: 1200,
    format: "json",
    formatversion: 2,
  });

  // formatversion=2 normally returns pages as an array.
  const pages = Array.isArray(searchResult.query?.pages)
    ? searchResult.query.pages
    : Object.values(searchResult.query?.pages || {});

  // Keep only usable photograph files.
  const candidates = pages.filter((page) => {
    const imageInfo = page.imageinfo?.[0];

    if (!imageInfo?.url || !imageInfo?.thumburl) {
      return false;
    }

    // Accept common photograph formats.
    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedMimeTypes.includes(imageInfo.mime)) {
      return false;
    }

    const titleWords = normalizeText(page.title).split(" ");

    // Reject illustrations and other unwanted image types.
    const containsExcludedWord = EXCLUDED_WORDS.some((word) =>
      titleWords.includes(word),
    );

    return !containsExcludedWord;
  });

  // No usable photographs were returned by Wikimedia.
  if (candidates.length === 0) {
    console.log(`No image candidates found for ${searchTerm}.`);
    return null;
  }

  // Prepare the vehicle information for filename matching.
  const makeWords = normalizeText(vehicle.make).split(" ");
  const modelWords = normalizeText(vehicle.model).split(" ");
  const year = String(vehicle.year);

  // Score each photograph based on its filename.
  const scoredCandidates = candidates.map((page) => {
    const titleWords = normalizeText(page.title).split(" ");

    let score = 0;

    // Require every manufacturer word to appear.
    const hasMake = makeWords.every((word) => titleWords.includes(word));

    if (!hasMake) {
      return { page, score: 0 };
    }

    score += 30;

    // Give points for matching model words.
    const matchedModelWords = modelWords.filter((word) =>
      titleWords.includes(word),
    );

    score += matchedModelWords.length * 15;

    // Give more points when the exact year or a year range matches.
    if (titleWords.includes(year)) {
      score += 40;
    } else if (hasYearMatch(titleWords, year)) {
      score += 30;
    }

    return { page, score };
  });

  // Sort from the strongest match to the weakest.
  scoredCandidates.sort((a, b) => b.score - a.score);

  const bestCandidate = scoredCandidates[0];

  // Require the manufacturer and at least one model word to match.
  if (!bestCandidate || bestCandidate.score < 45) {
    console.log(
      `No suitable Wikimedia image found for ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
    );

    return null;
  }

  const matchingCandidate = bestCandidate.page;

  console.log(
    `Selected Wikimedia image: ${matchingCandidate.title} (score: ${bestCandidate.score})`,
  );

  // Request full licensing metadata for only the selected image.
  const metadataResult = await requestWikimedia({
    action: "query",
    prop: "imageinfo",
    titles: matchingCandidate.title,
    iiprop: "url|extmetadata",
    iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist|Attribution",
    iiurlwidth: 1200,
    format: "json",
    formatversion: 2,
  });

  const metadataPages = Array.isArray(metadataResult.query?.pages)
    ? metadataResult.query.pages
    : Object.values(metadataResult.query?.pages || {});

  const selectedPage = metadataPages[0];
  const imageInfo = selectedPage?.imageinfo?.[0];

  // Make sure the selected image still has a usable URL.
  if (!imageInfo?.thumburl && !imageInfo?.url) {
    console.log(
      `Wikimedia image information unavailable: ${matchingCandidate.title}`,
    );

    return null;
  }

  const metadata = imageInfo.extmetadata || {};

  // Return the image and its licensing information.
  return {
    imageUrl: imageInfo.thumburl || imageInfo.url,
    imageTitle: selectedPage.title,
    imageLicense: metadata.LicenseShortName?.value || "Unknown",
    imageLicenseUrl: metadata.LicenseUrl?.value || "",
    imageAuthor: metadata.Artist?.value || "Unknown",
    imageAttribution: metadata.Attribution?.value || "",
  };
}
