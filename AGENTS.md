<!-- BEGIN:nextjs-agent-rules -->
# AGENTS.md

## Project Goal

We are rebuilding an existing Framer realtor website as a clean Next.js App Router project.

The goal is not to convert Framer code directly. The goal is to use the Framer site as design/reference material and rebuild the website in clean, maintainable Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Static marketing pages first

## Reference Material

Use these folders as reference material:

- `/reference/html` - saved Framer HTML files
- `/reference/screenshots` - desktop and mobile screenshots
- `/reference/notes.md` - project-specific notes, pages, style direction, copy notes, and business context

## Important Framer HTML Rule

Do not convert the Framer HTML directly.

Use the HTML only to extract:

- visible text
- page section order
- image references
- button/link labels
- nav/footer labels
- forms and field labels

Ignore:

- Framer-generated class names
- inline styles
- scripts
- animation wrappers
- metadata
- tracking scripts
- generated layout divs
- hidden content unless explicitly relevant

Use the screenshots to understand layout, spacing, typography, visual hierarchy, and responsive behavior.

Then rebuild each page cleanly in Next.js with TypeScript and Tailwind.

## Coding Style

- Keep components reusable and simple.
- Prefer semantic HTML.
- Use Tailwind utility classes.
- Avoid giant page files when a reusable component makes sense.
- Keep copy and repeated site values in a central config file when useful.
- Make pages responsive for desktop and mobile.
- Do not hardcode secrets.
- Do not add unnecessary dependencies.

## Commands

Run these after meaningful changes:

```bash
npm run lint
npm run build
```
<!-- END:nextjs-agent-rules -->
