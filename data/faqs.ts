import { business } from "@/data/business";
import type { FAQ } from "@/types";

/**
 * Home page FAQs.
 *
 * Every answer opens with a direct one- or two-sentence response before adding
 * context. That structure is what makes an answer usable as a featured snippet,
 * a voice result or a citation in an AI answer, and it is also simply the
 * clearest way to answer a question.
 */
export const homeFaqs: FAQ[] = [
  {
    question: "How do I get an appointment for glass or mirror work in Houston?",
    answer:
      "Call (832) 253-2925, message us on WhatsApp, or send a message with photos through the site. Martinez Orlyn Glass & Mirror schedules residential and commercial glass and mirror work across Houston and nearby communities. We will discuss the project, confirm site details, and set a time that works for the property.",
  },
  {
    question: "What areas do you serve around Houston, TX?",
    answer:
      `We are based in Houston and serve communities within about ${business.radiusMiles} miles, including Katy, Sugar Land, Cypress, Spring, Tomball, Humble, Conroe, Alvin, League City, Richmond and Fulshear. If you are nearby and need shower glass, mirrors, windows or glass repair, call ${business.phone} to confirm.`,
  },
  {
    question: "Do you work on residential and commercial properties?",
    answer:
      "Yes. We handle glass and mirror projects for homeowners and for commercial spaces such as offices, storefronts and multi-unit interiors. Residential work often centers on bath remodels and custom mirrors; commercial jobs add storefront glass, mirrored walls and scheduled installs around business hours.",
  },
  {
    question: "Can you install custom shower doors and enclosures?",
    answer:
      "Yes. We fabricate and install custom shower enclosures and shower doors sized to the opening, including frameless and framed options with hardware that matches the bath finish. Accurate field measurements come first so the glass fits the curb, walls and drain layout without forcing a stock size.",
  },
  {
    question: "Do you install custom mirrors and mirrored walls?",
    answer:
      "Yes. Custom mirrors for baths, vanities, entryways and living spaces are a core part of the work, along with full mirrored wall panels where a room needs light and depth. Panels are cut to the wall, edges finished as specified, and hung securely for residential or commercial interiors.",
  },
  {
    question: "Do you repair or replace broken window and door glass?",
    answer:
      "Yes. We replace broken panes, failed insulated units and damaged door glass, and we install new window and door glass when a remodel or upgrade calls for it. Call (832) 253-2925 with what failed and where the opening is — we will schedule an appointment to assess and quote the correct glass.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Martinez Orlyn Glass & Mirror is licensed and insured (license T189489). We are a family-owned Houston glass and mirror company with 22 years of hands-on experience on residential and commercial projects.",
  },
  {
    question: "How should I prepare for a glass or mirror appointment?",
    answer:
      "Clear access to the work area, note any measurements or photos you already have, and be ready to discuss finishes, glass type and timing. For shower glass, finished walls and a set curb help the install go smoothly; for mirrors and windows, clear the wall or opening so we can measure and work safely.",
  },
];
