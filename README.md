# Chemical Equity Initiative Website

Official website for the Chemical Equity VIP (Vertically Integrated Projects) at Georgia Institute of Technology.

## About

The Chemical Equity Initiative is a transdisciplinary project at the intersection of chemistry, public health, and advocacy. We analyze state and federal data, leveraging molecular understanding of chemical reactivity, physical properties, and toxicity profiles to establish accurate understanding and identify calibrated risk management solutions.

### Research Focus
- Occupational chemical exposure in non-technical professions
- Environmental justice and equity
- Worker safety and protection
- Data mining and analysis of exposure patterns
- Chemical toxicity profiling

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Routing:** React Router DOM 7
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/eahmed7/VIP-4602---Chemical-Equity---Website-Group.git
cd VIP-4602---Chemical-Equity---Website-Group
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Project Structure

```
vipwebsite/
├── public/
│   ├── images/
│   │   ├── people/       # Team member photos
│   │   ├── team/         # Team images
│   │   └── research/     # Research materials and figures
│   └── favicon.svg
├── src/
│   ├── App.tsx          # Main application component with all pages
│   ├── main.tsx         # Application entry point
│   ├── index.css        # Global styles and Tailwind
│   └── lib/
│       └── utils.ts     # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── vite.config.ts
```

## Pages

The website includes the following pages:

- **Home** (`/`) - Hero section and quick stats
- **Mission** (`/mission`) - Goals and key research questions
- **People** (`/team`) - Advisors, students, and alumni
- **Teams** (`/teams`) - Research subteams and their focus areas
- **Recent Events** (`/publications`) - Publications, research, and materials
- **Partners** (`/partners`) - Collaborators and supporters

## Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Deployment

This project is deployed on Vercel. Pushing to the `main` branch automatically triggers a production deployment.

### Deploy to Vercel

```bash
vercel --prod
```

## Research Teams

- **Atrazine Team** - Investigating endocrine disruption and agricultural worker safety
- **BioLab Team** - Studying the chemical aftermath of the BioLabs fire in Conyers, GA
- **Silicosis Team** - Researching silica exposure in engineered stone workforce
- **Modeling Team** - Modeling time-dependent chemical concentrations in confined spaces
- **Textile Team** - Analyzing chemical exposure in textile industry
- **Website Team** - Developing and maintaining the web presence

## Contributing

This is a student project as part of Georgia Tech's VIP program. For inquiries about contributing or collaboration:

**Faculty Advisor:** Dr. Pamela Pollet
Email: pamela.pollet@chemistry.gatech.edu

**Co-Advisor:** Dr. Jenny Houlroyd
Email: jenny.houlroyd@innovate.gatech.edu

## Team Meetings

- **Full Team:** Mondays 12:30-1:20 PM
- **Subteam meetings:** Scheduled after classes begin

## License

© 2024 Chemical Equity Initiative - Georgia Institute of Technology. All rights reserved.

## Acknowledgments

This work is supported by the **2024 Undergraduate Sustainability Education Innovation Grant** from the Georgia Tech Center for Teaching & Learning.
