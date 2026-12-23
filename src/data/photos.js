// Photography from Unsplash (https://unsplash.com/license), served through the
// Unsplash image CDN so each screen size downloads an appropriately sized file.
const CDN = "https://images.unsplash.com/";

export function photoUrl(id, width, ratio) {
  const params = new URLSearchParams({ auto: "format", fit: "crop", w: String(width), q: "72" });
  if (ratio) params.set("h", String(Math.round(width / ratio)));
  return `${CDN}${id}?${params}`;
}

export function photoSrcSet(id, ratio, widths = [480, 720, 960, 1280, 1600]) {
  return widths.map((w) => `${photoUrl(id, w, ratio)} ${w}w`).join(", ");
}

export const photos = {
  hero: {
    id: "photo-1666214277730-e9c7e755e5a3",
    alt: "A doctor in a white coat talking with a seated patient in a bright examination room",
  },
  hallway: {
    id: "photo-1787496994867-939269b4d323",
    alt: "A quiet clinic corridor with panelled walls, framed botanical prints and a small seating area",
  },
  waiting: {
    id: "photo-1731514721772-329626f84c8b",
    alt: "A calm waiting area with two upholstered armchairs and soft lighting",
  },
  support: {
    id: "photo-1758691462071-757bca955439",
    alt: "A doctor resting a reassuring hand on a patient's arm across a desk",
  },
};
