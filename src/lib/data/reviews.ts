export type Review = {
  quote: string
  author: string
}

export const reviewSummary = {
  rating: 4.9,
  count: 106,
  platform: "Google",
  /** Opens the Google listing and its reviews. Swap in the exact reviews link from her Business Profile if available. */
  href: "https://www.google.com/maps/search/?api=1&query=Rainbow+Paws+Grooming+660+Hegeman+Ave+Brooklyn+NY+11207",
} as const

export const reviews = [
  {
    quote: "I loved that she works with only one dog at a time, creating a calm, low-stress environment. She was incredibly patient, took her time, and sent me reassuring videos throughout the appointment.",
    author: "Lynnette F.",
  },
  {
    quote: "Shaky was severely matted, and her nails were extremely long… But from the moment the groomer began interacting with her, I could see Shaky slowly becoming more comfortable and relaxed.",
    author: "K. A.",
  },
  {
    quote: "It was Ollie’s first grooming session, and the experience was great… She even offered to FaceTime during the session just for my own peace of mind.",
    author: "Olivia H.",
  },
  {
    quote: "One of my favorite things is how private and calm the environment is. There aren’t a lot of animals there at once, which made the experience so much less stressful for my puppy.",
    author: "Dyce C.",
  },
  {
    quote: "She was also incredibly informative, explaining what she was doing, why it was necessary, and how I can properly maintain his coat at home between appointments.",
    author: "Kevina B.",
  },
  {
    quote: "Wynter was wonderful, very patient with my anxious greyhound, and very thorough with the grooming. I absolutely recommend Rainbow Paws if you need high-quality dog grooming at a reasonable price!",
    author: "Tyler K.",
  },
  {
    quote: "I originally found Rainbow Paws on TikTok and loved what I saw… I also really wanted to support an LGBTQ+/queer-friendly groomer, so I decided to give her a try.",
    author: "Camm D.",
  },
  {
    quote: "I loved how she did my puppy’s first grooming. He smelled so amazing after. I loved how gentle she was with him.",
    author: "Tamica T.",
  },
  {
    quote: "He can be a little anxious during grooming, and they were so patient, gentle, and attentive with him. They kept me updated throughout the process and made sure he was comfortable.",
    author: "Kiara A.",
  },
] satisfies Review[]
