// Frontend content for City Pin Builders.
// The `projects` database table is currently empty, so the client-confirmed projects live here.
// Anything not confirmed by the client (price, plot sizes, approval numbers, availability)
// is deliberately omitted. Edit this file – or add rows in the admin dashboard – to update.

export type ConfirmedProject = {
  id: string;
  name: string;
  locality: string;
  town: string;
  category: string;
  description: string;
  note?: string;
  // Fill these in ONLY when confirmed by the client. Empty = shown as "Ask our team".
  price?: string;
  plotSizes?: string;
  approval?: string;
  availability?: string;
};

export const confirmedProjects: ConfirmedProject[] = [
  {
    id: "divyam-nagar",
    name: "Divyam Nagar",
    locality: "Nallampalli",
    town: "Dharmapuri",
    category: "Residential plots",
    description: "A plotted layout in Nallampalli. Speak to our team for the current plot details.",
  },
  {
    id: "santhi-garden",
    name: "Santhi Garden",
    locality: "Odasalpatti",
    town: "Dharmapuri",
    category: "Residential plots",
    description:
      "A plotted layout in Odasalpatti. Ask us about layout, availability and site visits.",
  },
  {
    id: "gunavathi-nagar",
    name: "Gunavathi Nagar",
    locality: "Gundalpatti",
    town: "Dharmapuri",
    category: "Residential plots",
    description: "Located in Gundalpatti, near Varuvaan Vadivelaan College.",
    note: "Near Varuvaan Vadivelaan College",
  },
  {
    id: "sai-nagar",
    name: "Sai Nagar",
    locality: "Somanahalli, Palacode Road",
    town: "Dharmapuri",
    category: "Residential plots",
    description: "A plotted layout on Palacode Road, Somanahalli.",
  },
  {
    id: "oddapatti-plots-housing",
    name: "Oddapatti Plots & Budget Housing",
    locality: "Oddapatti",
    town: "Dharmapuri",
    category: "Plots & budget housing",
    description: "Plots and budget housing projects near Tholilmaiyam and Old Quarters.",
    note: "Near Tholilmaiyam and Old Quarters",
  },
];

// Service localities – NOT individual verified projects.
export const serviceLocalities: Record<string, string[]> = {
  Dharmapuri: [
    "Vennampatti",
    "Virupakshipuram",
    "Ilakyampatti",
    "Solaikkottai",
    "Teachers Colony",
    "Near Dharmapuri Court",
  ],
};

export const services = [
  {
    icon: "plot",
    title: "Residential Plots",
    text: "Plots in established and growing neighbourhoods, ready for you to build your home.",
  },
  {
    icon: "shield",
    title: "DTCP-Approved Plots",
    text: "Ask us which layouts are DTCP-approved. Approval status is confirmed per property.",
  },
  {
    icon: "sprout",
    title: "Agricultural Land",
    text: "Farm and agricultural land across Dharmapuri and the surrounding region.",
  },
  {
    icon: "handshake",
    title: "Land Buying Assistance",
    text: "Support from shortlisting a site to visiting it and understanding the next steps.",
  },
  {
    icon: "compass",
    title: "Property Guidance",
    text: "Straightforward, local advice so you can decide with confidence.",
  },
  {
    icon: "house",
    title: "Budget Housing Projects",
    text: "Budget-friendly housing opportunities, including projects near Oddapatti.",
  },
] as const;

// -----------------------------------------------------------------------------
// VIDEO LINKS - add new links here (tracking params like ?si= / ?jplx= are ignored).
// -----------------------------------------------------------------------------
export const instagramLinks: string[] = [
  "https://www.instagram.com/reel/DfV20Wlsluc/",
  "https://www.instagram.com/reel/DgWTkORTA6T/",
  "https://www.instagram.com/reel/DgRFXMkzl-2/",
  "https://www.instagram.com/reel/DgL7bOBMa4k/",
  "https://www.instagram.com/p/DgJh4eBTz8q/",
  "https://www.instagram.com/reel/DgGx1afBZpK/",
  "https://www.instagram.com/reel/DgBoPv2Brkr/",
  "https://www.instagram.com/reel/Df8erkUh0mh/",
  "https://www.instagram.com/reel/Df3VHNshnWH/",
  "https://www.instagram.com/reel/DfyLjUzBwiq/",
];

export const youtubeLinks: string[] = [
  // Shorts provided by the client
  "https://youtube.com/shorts/s1xpY6RFKfc",
  "https://youtube.com/shorts/cMmacjN9Lwg",
  "https://youtube.com/shorts/kXCBThXvOZ0",
  "https://youtube.com/shorts/d7gHdi_sA0c",
  // From the official channel feed: https://www.youtube.com/channel/UCPL-N9yjFhwdU8Le8bkUleA
  "https://youtube.com/shorts/jHbAz432Hz4",
  "https://youtube.com/shorts/hSWfLCuhRZI",
  "https://youtube.com/shorts/mJhHMTW3ixo",
  "https://youtube.com/shorts/aHCNiKn1uKk",
  "https://youtube.com/shorts/gO7G6LmdcXo",
  "https://youtube.com/shorts/H-ddHfchh-M",
  "https://youtube.com/shorts/8UOVBwmAnCo",
  "https://youtube.com/shorts/_m7BOaqaEgI",
];

// Titles from the channel feed. Videos without an entry get a generic title.
export const youtubeTitles: Record<string, string> = {
  s1xpY6RFKfc: "City Pin Builders on YouTube Shorts",
  cMmacjN9Lwg: "Aishwaryam Nagar house plots for sale",
  jHbAz432Hz4: "DTCP RERA approval plots for sale in Pennagaram",
  hSWfLCuhRZI: "40 cent land for sale in Dharmapuri",
  mJhHMTW3ixo: "Commercial land for sale in Dharmapuri",
  aHCNiKn1uKk: "Plot for sale in Dharmapuri",
  gO7G6LmdcXo: "Low budget plots for sale",
  "H-ddHfchh-M": "1500 sq.ft north-facing plot for sale",
  "8UOVBwmAnCo": "Plot for sale near the new bus stand",
  _m7BOaqaEgI: "Home for sale in Dharmapuri",
};

export const interestOptions = [
  "Residential Plot",
  "Agricultural Land",
  "DTCP-Approved Plot",
  "Other",
];
