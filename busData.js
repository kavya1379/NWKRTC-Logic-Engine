import { normalizePlace } from "./places.js";

// ------------------------------------------------------------
// SAMPLE DATA ONLY.
// This is NOT real NWKRTC data and there is NO live GPS tracking.
// You can edit the buses below to add or change routes and times.
// ------------------------------------------------------------

// Locations shown in the FROM and TO dropdowns
export const locations = [
  "Hubballi",
  "Dharwad",
  "Unkal",
  "Navanagar",
  "Sattur",
];

// ------------------------------------------------------------
// BUS DETAILS
// ------------------------------------------------------------

export const buses = [
  {
    id: 1,
    number: "HD-101",
    startTime: "06:30",
    delayMinutes: 0,
    stops: [
      { name: "Hubballi", min: 0 },
      { name: "Navanagar", min: 15 },
      { name: "Unkal", min: 25 },
      { name: "Dharwad", min: 45 },
    ],
  },
  {
    id: 2,
    number: "HD-102",
    startTime: "07:15",
    delayMinutes: 5,
    stops: [
      { name: "Hubballi", min: 0 },
      { name: "Unkal", min: 20 },
      { name: "Sattur", min: 35 },
      { name: "Dharwad", min: 45 },
    ],
  },
  {
    id: 3,
    number: "HD-103",
    startTime: "08:00",
    delayMinutes: 0,
    stops: [
      { name: "Hubballi", min: 0 },
      { name: "Navanagar", min: 15 },
      { name: "Unkal", min: 25 },
      { name: "Sattur", min: 40 },
      { name: "Dharwad", min: 50 },
    ],
  },
  {
    id: 4,
    number: "HD-104",
    startTime: "09:30",
    delayMinutes: 10,
    stops: [
      { name: "Hubballi", min: 0 },
      { name: "Navanagar", min: 15 },
      { name: "Unkal", min: 25 },
      { name: "Dharwad", min: 45 },
    ],
  },
  {
    id: 5,
    number: "DH-201",
    startTime: "06:45",
    delayMinutes: 0,
    stops: [
      { name: "Dharwad", min: 0 },
      { name: "Sattur", min: 10 },
      { name: "Unkal", min: 25 },
      { name: "Navanagar", min: 35 },
      { name: "Hubballi", min: 50 },
    ],
  },
  {
    id: 6,
    number: "DH-202",
    startTime: "08:20",
    delayMinutes: 5,
    stops: [
      { name: "Dharwad", min: 0 },
      { name: "Unkal", min: 20 },
      { name: "Navanagar", min: 30 },
      { name: "Hubballi", min: 45 },
    ],
  },
  {
    id: 7,
    number: "DH-203",
    startTime: "10:10",
    delayMinutes: 0,
    stops: [
      { name: "Dharwad", min: 0 },
      { name: "Sattur", min: 10 },
      { name: "Unkal", min: 25 },
      { name: "Hubballi", min: 45 },
    ],
  },
  {
    id: 8,
    number: "DH-204",
    startTime: "17:30",
    delayMinutes: 10,
    stops: [
      { name: "Dharwad", min: 0 },
      { name: "Sattur", min: 10 },
      { name: "Unkal", min: 25 },
      { name: "Navanagar", min: 35 },
      { name: "Hubballi", min: 50 },
    ],
  },
];

// ------------------------------------------------------------
// POPULAR ROUTES
// ------------------------------------------------------------

export const popularRoutes = [
  {
    id: 1,
    from: "Hubballi",
    to: "Dharwad",
    stops: ["Navanagar", "Unkal"],
  },
  {
    id: 2,
    from: "Dharwad",
    to: "Hubballi",
    stops: ["Sattur", "Unkal", "Navanagar"],
  },
  {
    id: 3,
    from: "Hubballi",
    to: "Unkal",
    stops: ["Navanagar"],
  },
  {
    id: 4,
    from: "Unkal",
    to: "Dharwad",
    stops: ["Sattur"],
  },
];

// ------------------------------------------------------------
// HELPER FUNCTIONS
// ------------------------------------------------------------

// Convert time into total minutes
function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// Convert total minutes into 12-hour time format
function formatTime(totalMinutes) {
  const minutesInDay = totalMinutes % (24 * 60);

  const hours24 = Math.floor(minutesInDay / 60);
  const minutes = minutesInDay % 60;

  const suffix = hours24 >= 12 ? "PM" : "AM";

  const hours12 =
    hours24 % 12 === 0 ? 12 : hours24 % 12;

  return `${hours12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

// ------------------------------------------------------------
// SEARCH BUSES
// ------------------------------------------------------------

export function searchBuses(from, to) {
  const results = [];

  const wantFrom = normalizePlace(from).toLowerCase();
  const wantTo = normalizePlace(to).toLowerCase();

  buses.forEach((bus) => {
    const names = bus.stops.map((stop) => stop.name);

    const lower = names.map((name) => name.toLowerCase());

    const fromIndex = lower.indexOf(wantFrom);
    const toIndex = lower.indexOf(wantTo);

    if (
      fromIndex !== -1 &&
      toIndex !== -1 &&
      fromIndex < toIndex
    ) {
      const start = toMinutes(bus.startTime);

      const departure =
        start + bus.stops[fromIndex].min;

      const arrival =
        start + bus.stops[toIndex].min;

      results.push({
        id: bus.id,
        number: bus.number,

        from: names[fromIndex],
        to: names[toIndex],

        departureValue: departure,

        departure: formatTime(departure),
        arrival: formatTime(arrival),

        estimatedArrival: formatTime(
          arrival + bus.delayMinutes
        ),

        delayMinutes: bus.delayMinutes,

        // Stops between FROM and TO, including both
        stops: names.slice(fromIndex, toIndex + 1),
      });
    }
  });

  // Sort buses by earliest departure
  return results.sort(
    (a, b) => a.departureValue - b.departureValue
  );
}

// ------------------------------------------------------------
// APPROXIMATE MAP POSITIONS
// Used for displaying destinations on the map.
// These are sample coordinates, not live bus GPS locations.
// ------------------------------------------------------------

export const placeCoords = {
  Hubballi: {
    lat: 15.3647,
    lng: 75.124,
  },

  Dharwad: {
    lat: 15.4589,
    lng: 75.0078,
  },

  Unkal: {
    lat: 15.3811,
    lng: 75.0997,
  },

  Navanagar: {
    lat: 15.3925,
    lng: 75.1052,
  },

  Sattur: {
    lat: 15.4496,
    lng: 75.0262,
  },
};

// ------------------------------------------------------------
// TRACKABLE BUSES
// DEMO buses are for college presentation purposes.
// ------------------------------------------------------------

export const trackableBuses = [
  ...buses.map((bus) => bus.number),
  "DEMO-1",
  "DEMO-2",
];
