export type AudienceSection = {
  title: string;
  body: string;
};

export type Audience = {
  id: string;
  label: string;
  caption: string;
  headline: string;
  detailsHeadlineLines: [string, string];
  description: string;
  sections: AudienceSection[];
  note: string;
};

export type OfficialDetail = {
  label: string;
  value: string;
  href?: string;
};

export const audiences: Audience[] = [
  {
    id: 'startups-and-companies',
    label: 'Startups and Companies',
    caption: 'Founders, product teams, and established companies',
    headline: "We don't run trials. We engineer outcomes.",
    detailsHeadlineLines: ["We don't run trials.", 'We engineer outcomes.'],
    description:
      'Access a unique scaled environment of students and teachers. We offer three distinct paths: Incubator, Accelerator, and Feature Lab.',
    sections: [
      {
        title: 'Why this fits',
        body:
          'You are an edtech founder or product leader seeking faster decision-making, real adoption data, and honest feedback from actual school environments.',
      },
      {
        title: 'What LaunchED brings',
        body:
          'A direct bridge between innovation and impact. Test your product in diverse, flexible school-choice settings that allow you to iterate at product speed.',
      },
      {
        title: 'What happens next',
        body:
          "Introduce your company below. Let us know if you're at ASU+GSV so we can align you with the right stage, from early seed to mature feature testing.",
      },
    ],
    note: 'Move past polished pitch decks and prove your product works in the real world.',
  },
  {
    id: 'investors',
    label: 'Investors',
    caption: 'Capital, strategic partners, and backers',
    headline: 'Invest based on real-world signal, not false promises.',
    detailsHeadlineLines: [
      'Invest based on real-world signal,',
      'not false promises.',
    ],
    description:
      'Gain earlier exposure to de-risked companies and higher-quality diligence data backed by actual implementations in live school environments.',
    sections: [
      {
        title: 'Why this fits',
        body:
          'You deploy capital in edtech and are tired of long sales cycles, slow pilots, and the limited real-world validation found in traditional public districts.',
      },
      {
        title: 'What LaunchED brings',
        body:
          'A shorter time to truth. See exactly what gains traction and solves complex problems before making broader scale and capital decisions.',
      },
      {
        title: 'What happens next',
        body:
          "Share your details and let's connect at ASU+GSV to discuss co-investing, deal flow, and accessing our pipeline of validated innovation.",
      },
    ],
    note:
      'Our ambition is to flip the usual process: generate stronger proof first, then drive scale and capital conversations.',
  },
  {
    id: 'educational-partners',
    label: 'Educational Partners',
    caption: 'Schools, operators, and education organizations',
    headline: 'Innovate without the bureaucracy.',
    detailsHeadlineLines: ['Innovate without', 'the bureaucracy.'],
    description:
      'Join a network of forward-thinking schools and operators testing the future of education in real classrooms.',
    sections: [
      {
        title: 'Why this fits',
        body:
          'You lead a school network or educational organization and want access to cutting-edge tools without the slow, traditional district procurement cycle.',
      },
      {
        title: 'What LaunchED brings',
        body:
          'Curated, high-potential edtech solutions ready for real-world pilot testing, allowing your teachers and operators to directly shape the tools they use.',
      },
      {
        title: 'What happens next',
        body:
          'Submit the form and let us know if you are at ASU+GSV. Our team will follow up to discuss bringing LaunchED innovations to your campuses.',
      },
    ],
    note:
      'The core idea is simple: connect the strongest ideas in education with real schools and real operators.',
  },
  {
    id: 'general',
    label: 'General',
    caption: 'Open inquiries and broader questions',
    headline: "Let's push education forward.",
    detailsHeadlineLines: ["Let's push education", 'forward.'],
    description:
      'Whether you are in policy, media, or simply share our vision for the future of school choice, we want to hear from you.',
    sections: [
      {
        title: 'Why this fits',
        body:
          "You have a unique proposal, a referral, or a broader interest that doesn't fit neatly into an operator, startup, or investor bucket.",
      },
      {
        title: 'What LaunchED brings',
        body:
          'A dedicated team ready to review your inquiry and route it directly to the right decision-makers.',
      },
      {
        title: 'What happens next',
        body:
          'Submit your basic information below, and we will ensure it gets to the right person.',
      },
    ],
    note:
      'If there is a better fit later, our team will re-route it without making you start over.',
  },
];

export const officialDetails: OfficialDetail[] = [
  {
    label: 'Official contact',
    value: 'contact@launchedgroup.com',
    href: 'mailto:contact@launchedgroup.com',
  },
  {
    label: 'Current owner',
    value: 'Launched, Inc.',
  },
  {
    label: 'Address',
    value:
      '6245 North Federal Highway, 5th Floor\nFort Lauderdale, Florida 33308\nUnited States',
  },
  {
    label: 'Trademark',
    value: 'LAUNCHED ED, U.S. Registration No. 7008127',
  },
  {
    label: 'Status',
    value: 'Live registered service mark, organized in Delaware.',
  },
];
