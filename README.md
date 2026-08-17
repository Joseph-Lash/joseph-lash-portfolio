# Joseph Lash Portfolio

A cinematic portfolio for Joseph Lash, combining software-development work,
professional experience, and original photography.

Built as a client-side React application with Vite and React Router.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Use `npm run lint`, `npm run build`, and `npm test` to validate changes.

## Vercel

Import the repository and use Vercel's **Vite** framework preset. The default
build command (`npm run build`) and output directory (`dist`) are correct. The
included `vercel.json` rewrite keeps direct links such as `/about`, `/projects`,
and `/experience` working after deployment.
