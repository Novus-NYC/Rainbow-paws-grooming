export type Review = {
  quote: string
  author: string
}

export const reviewSummary = {
  rating: 4.9,
  count: 106,
  platform: "Google",
} as const

export const reviews = [
  {
    quote: "It was Ollie’s first grooming session, and the experience was great. The booking process was easy, and Wynter answered every question I had.",
    author: "Olivia H.",
  },
  {
    quote: "She gave Denim an expertly done trim to get him comfortable with the process and even rewarded him with a treat afterward.",
    author: "Lynnette F.",
  },
  {
    quote: "It was my pup, Bijou’s first grooming ever, and I couldn’t be happier with the results! She did an amazing job with his bath, trim, and overall grooming.",
    author: "Duwina S.",
  },
  {
    quote: "Wynter was wonderful, very patient with my anxious greyhound, and very thorough with the grooming.",
    author: "Tyler K.",
  },
  {
    quote: "Wynter was so gentle and patient with Zeus, taking her time and working at his pace, even if that meant taking breaks in between.",
    author: "Kevina B.",
  },
  {
    quote: "he can be a little anxious during grooming, and they were so patient, gentle, and attentive with him.",
    author: "Kiara A.",
  },
  {
    quote: "I loved how she did my puppy's first grooming. He smelled so amazing after. I loved how gentle she was with him.",
    author: "Tamica T.",
  },
  {
    quote: "Great service and my chucky looks like a new dog",
    author: "Franklyn B.",
  },
] satisfies Review[]
