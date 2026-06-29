# Restaurant Landing Page — Figma to Code

A pixel-perfect implementation of a restaurant landing page built from a Figma community design. This project was built as a **frontend portfolio proof point** to demonstrate Figma-to-code workflow using modern web technologies.

**Live Demo:** [restaurant-landing-eta-dusky.vercel.app](https://restaurant-landing-eta-dusky.vercel.app/)  
**Figma Source:** [Restaurant Website Landing Page Design](https://www.figma.com/design/uYWJWJr6laPNAPuCF9utp6/Restaurant-website-Landing-Page-Design--Community-)

---

## The Process

### 1. Figma Design Inspection
Started by inspecting the Figma community file — analyzing layout structure, spacing, typography, color palette, and component hierarchy before writing a single line of code.

### 2. MCP Integration with Claude Code
Used the **Figma MCP server** (`figma-developer-mcp`) integrated directly into Claude Code on the desktop. This allowed Claude to:
- Read Figma node IDs and extract design tokens directly from the file
- Pull exact hex colors, font sizes, spacing values, and layout data
- Reference specific frames and components without manual copy-paste

**Setup used:**
```json
{
  "mcpServers": {
    "figma": {
      "command": "/usr/local/bin/figma-developer-mcp",
      "args": ["--stdio"],
      "env": {
        "FIGMA_API_KEY": "your_figma_api_key"
      }
    }
  }
}
```

### 3. Component Breakdown
Before coding, broke down the design into components:
- `Navbar` — logo, navigation links, CTA button
- `Hero` — full-width background image, headline, subtext, CTA
- `About` — split layout with image and text
- `Menu` — card grid with food items
- `Testimonials` — customer review cards
- `Reservation` — form section
- `Footer` — links and social icons

### 4. Code Generation with Claude Code
Used Claude Code to translate each Figma frame into a React component, matching:
- Exact color values from the design tokens
- Typography scale (font family, size, weight, line height)
- Spacing and padding using Tailwind utility classes
- Responsive breakpoints for mobile and desktop

### 5. Iteration & Polish
After initial generation, manually reviewed each component against the Figma design and iterated on:
- Hover states and transitions not present in static Figma frames
- Mobile responsiveness
- Image optimization using `next/image`
- Performance and accessibility

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | React framework, App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Figma MCP | Design-to-code bridge |
| Claude Code | AI-assisted development |
| Vercel | Deployment |

---

## What This Demonstrates

- **Figma literacy** — ability to read and interpret professional design files
- **Design accuracy** — pixel-perfect translation from design to code
- **Component architecture** — clean, reusable React components
- **Modern tooling** — MCP-powered AI-assisted development workflow
- **Responsive design** — works across mobile, tablet, and desktop

---

## Running Locally

```bash
git clone https://github.com/mit-adrian/restaurant-landing-page
cd restaurant-landing-page
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## About the Developer

Built by **Adrian Karlo Siangco** — Full-stack developer and MIT candidate at USTP-CDO, Philippines.

- Portfolio: [siangco.me](https://siangco.me)
- GitHub: [github.com/mit-adrian](https://github.com/mit-adrian)
- Email: appdev.adrian@gmail.com
