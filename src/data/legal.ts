/**
 * Sample policy text so the site has complete, linked pages. It is general wording, not
 * legal advice: have a lawyer review every page before this goes live for a real clinic.
 */
export type LegalSection = { heading: string; paragraphs: string[] };

export type LegalPageContent = {
  slug: "privacy" | "terms" | "notice-of-privacy-practices" | "accessibility";
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

const updated = "November 26, 2026";

export const legalPages: Record<LegalPageContent["slug"], LegalPageContent> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "How Lumora Health collects, uses and protects the information you share on this website.",
    updated,
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "When you create an account or book a visit we collect your name, email address and the details you give us about your appointment, such as the doctor you chose, the time and the reason for your visit.",
          "Like most websites we also receive basic technical information, such as your browser type and the pages you visit, so we can keep the site secure and working well.",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "We use your information to create your account, schedule and manage your appointments, send confirmations and reminders, and keep your account secure.",
          "We do not sell your personal information.",
        ],
      },
      {
        heading: "How we protect it",
        paragraphs: [
          "Your password is stored in a protected form and is never visible to our staff. Connections to this site are encrypted, and access to patient information is limited to the people who need it to provide your care.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We use a small number of cookies to keep you signed in and to remember your theme preference. We do not use advertising cookies.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can ask to see, correct or delete the personal information in your account at any time by contacting us. Some records may need to be kept for as long as the law requires.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Use",
    description: "The rules for using the Lumora Health website and online booking.",
    updated,
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "By using this website you agree to these terms. Please use it only for lawful purposes and do not try to interfere with its security or operation.",
        ],
      },
      {
        heading: "Not for emergencies",
        paragraphs: [
          "This website is not for medical emergencies. If you think you may be having an emergency, call 911 or go to your nearest emergency department.",
        ],
      },
      {
        heading: "General information, not medical advice",
        paragraphs: [
          "The information on this website is for general purposes and is not a substitute for professional medical advice, diagnosis or treatment. Always ask your doctor about your own situation.",
        ],
      },
      {
        heading: "Your account",
        paragraphs: [
          "You are responsible for keeping your password private and for the activity on your account. Tell us straight away if you think someone else has used it.",
        ],
      },
      {
        heading: "Appointments",
        paragraphs: [
          "Booking online requests a time with your chosen doctor. Cancellation and rescheduling windows are shown when you manage a booking. Visit prices without insurance are listed on our pricing page.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update these terms from time to time. The date at the top of this page shows when they last changed.",
        ],
      },
    ],
  },
  "notice-of-privacy-practices": {
    slug: "notice-of-privacy-practices",
    title: "Notice of Privacy Practices",
    description:
      "How medical information about you may be used and shared, and how you can get access to it.",
    updated,
    sections: [
      {
        heading: "Our promise",
        paragraphs: [
          "We are required by law to protect the privacy of your health information, to give you this notice of our duties and privacy practices, and to follow the terms of the notice currently in effect.",
        ],
      },
      {
        heading: "How we may use and share your information",
        paragraphs: [
          "Treatment: we share information among the doctors and staff involved in your care.",
          "Payment: we use your information to bill you or your insurance plan for the care you receive.",
          "Health care operations: we use information to run our practice, improve quality and train our staff.",
          "Other uses: we share information when the law requires it, for example to protect public health, and otherwise only with your written permission.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to see or get a copy of your health records, and to correct information you believe is wrong.",
          "You can ask us to limit how we use or share your information, and to contact you in a particular way, for example by mail instead of email.",
          "You can ask for a list of the times we have shared your information, and you can ask for a paper copy of this notice at any time.",
        ],
      },
      {
        heading: "Questions or complaints",
        paragraphs: [
          "If you think your privacy rights have been violated, you can contact us or file a complaint with the U.S. Department of Health and Human Services. We will not treat you differently for making a complaint.",
        ],
      },
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility",
    description:
      "Our commitment to making the Lumora Health website usable for everyone.",
    updated,
    sections: [
      {
        heading: "Our commitment",
        paragraphs: [
          "We want everyone to be able to find a doctor, book a visit and manage their care on this website, including people who use assistive technology.",
        ],
      },
      {
        heading: "What we do",
        paragraphs: [
          "Pages use clear headings and landmarks, links and buttons can be reached with the keyboard, images have text alternatives, and colors are chosen for readable contrast. Animations are turned off for people who ask their device to reduce motion.",
        ],
      },
      {
        heading: "Tell us about a problem",
        paragraphs: [
          "If something on this website is hard to use, please contact us and tell us what happened and which page you were on. We will work to fix it, and we are happy to help you complete what you need by phone in the meantime.",
        ],
      },
    ],
  },
};
