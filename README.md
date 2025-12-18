# Database setup & project initialization

1. Install docker and execute the `docker-compose.yml` file with the `Docker DX` VS Code extension or `docker compose -f docker-compose.yml up` command.

2. Create `.env` file in root project, and copy the content from `example.dev` to it.

3. Run `npx prisma migrate deploy && npx prisma generate` to create the database schema and generate Prisma client.

4. Run `npm i && npx prisma studio --config ./prisma.config.ts` to see the ER diagram.

5. Run `openssl rand -base64 32` on your terminal to generate a new secret and set it to `AUTH_SECRET` in the `.env` file.

6. Run `npm run seed` to populate the database with test data.

7. Run `npm run dev` to start the development server.

8. Go to `/register` route to create the first user. Choose any user from the `prisma/seed/allUsers.json` file.

9. Email verification code is logged to the terminal, as email service is not configured yet. Either copy the code from there and verify the email, or click on the verification link logged to the terminal.

10. Unverified users cannot login.

11. Protect any api route though `proxy.ts` in the project root.

12. Keep any protected route inside `/app/(protected)` route group.

13. To get the current user session: Import and await the `auth()` helper function from the configuration file in Server Components, or use the `useSession()` hook (from next-auth/react) in Client Components.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
