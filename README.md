# Jonathan Munan Real Estate

Website for Jonathan Munan, a Calgary real estate agent. Built with Next.js, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 20.9 or newer

## Getting started

Install the dependencies

```bash
npm install
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

Create a `.env.local` file to enable email delivery through Resend and lead delivery to Follow Up Boss (used by the newsletter, buyer's guide, home value, investor, and open house forms):

```dotenv
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=hello@example.com
CONTACT_FROM_EMAIL=website@your-domain.com
FUB_API_KEY=your_follow_up_boss_api_key
```

## Commands

```bash
npm run dev    # Start development server
npm run build  # Create a production build
npm run start  # Start the production server
npm run lint   # Run ESLint
```
