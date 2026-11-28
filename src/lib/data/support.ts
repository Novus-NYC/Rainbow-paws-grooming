export type FAQItem = {
  question: string
  answer: string
  placement: {
    home?: "intro" | "list"
    contact?: "list"
  }
}

export type Review = {
  quote: string
  author: string
}

export const faqs = [
  {
    question: "Why choose Rainbow Paws?",
    answer:
      "Every appointment is one-on-one in a calm, private home studio. Your dog gets time to acclimate, and a rest and water break halfway through. You get 16+ years of grooming experience and a veterinary technician background.",
    placement: { home: "intro" },
  },
  {
    question: "How does home-based grooming work?",
    answer:
      "The studio is appointment-only, inside the home. You come in through the home to the grooming area, with no crowded waiting room and no kennel stress.",
    placement: { contact: "list" },
  },
  {
    question: "How much does it cost?",
    answer:
      "Prices depend on breed, size, and coat condition. See Services & Pricing for current rates.",
    placement: { home: "list", contact: "list" },
  },
  {
    question: "Are evening appointments available?",
    answer:
      "Limited evening appointments may be available on request. Mention your preferred days and times when you book.",
    placement: { home: "list", contact: "list" },
  },
  {
    question: "Any breed or weight restrictions?",
    answer:
      "Double-coated breeds are not groomed, because of the heavy shedding. House calls are limited to full grooms up to 30 lbs and short-hair baths up to 60 lbs.",
    placement: { home: "list", contact: "list" },
  },
  {
    question: "Do you groom cats?",
    answer: "No, Rainbow Paws no longer grooms cats.",
    placement: { contact: "list" },
  },
  {
    question: "Do you travel?",
    answer:
      "House calls are only for clients with a pet spa in their building, with at least three days notice.",
    placement: { contact: "list" },
  },
] satisfies FAQItem[]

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

export const sameDayBookingNote =
  "Same day and after-hours appointments by request when scheduling permits."
