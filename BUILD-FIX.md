# DevStak build fix

## Backend architecture

This project version uses MongoDB with Mongoose. It does not use Prisma and does not require `@prisma/client` or a `prisma/schema.prisma` file.

The active Express application is started from `server/src/server.ts`. It imports `server/src/app.ts`, which mounts `server/src/routes/admin.routes.ts` and `server/src/routes/public.routes.ts`. Database connectivity is managed by `server/src/config/database.ts`.

## Why the Prisma errors occurred

The local checkout shown in the supplied terminal output contains an additional, stale Prisma implementation: `src/index.ts`, `src/prisma.ts`, `src/seed.ts`, `src/routes/admin.ts`, `src/routes/public.ts`, and `src/routes/auth.ts`. Those files are not part of the active Mongoose app, but the previous TypeScript configuration included every TypeScript file under `src`, so the compiler picked them up.

## Change made

`server/tsconfig.json` now excludes those stale legacy files from compilation while retaining strict type checking for the active Mongoose application. No Prisma dependency was added, and no active Mongoose routes, models, controllers, or database code were removed.

## Apply this to an existing checkout

1. Back up your current project.
2. Replace `server/tsconfig.json` with the file in this archive.
3. From the `server` directory run:

   ```bash
   npm install
   npm run build
   ```

4. If you still see the same Prisma errors, confirm that the build is running from this checkout and that `server/tsconfig.json` was replaced. You can inspect the effective file list with:

   ```bash
   npx tsc -p tsconfig.json --listFilesOnly
   ```

   The excluded legacy files should not appear in the compiler file list.

## Important

This archive is based on the uploaded DevStak source ZIP. The updated TypeScript configuration addresses the exact Prisma-file compilation issue shown in the terminal output. A clean production build could not be executed here because project dependencies are not installed in this environment; run the build command above on your machine to verify it.
