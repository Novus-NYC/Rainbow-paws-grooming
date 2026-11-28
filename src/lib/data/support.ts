export type FAQItem = {
  question: string
  answer: string
  placement: {
    home?: "list"
    contact?: "list"
  }
}

export const faqs = [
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

export const sameDayBookingNote =
  "Same day and after-hours appointments by request when scheduling permits."
