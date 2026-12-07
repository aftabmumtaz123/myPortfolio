# DevStak build and deployment notes

## This project uses MongoDB/Mongoose, not Prisma

The backend dependencies and source files use `mongoose`. There is no Prisma schema, Prisma client, or Prisma runtime in this project. Do not add `@prisma/client` or run `prisma generate` for this codebase.

## Install dependencies

From the project root:

```bash
npm install
npm --prefix client install
npm --prefix server install
```

## Build

From the project root:

```bash
npm run build
```

Or build each application separately:

```bash
npm --prefix client run build
npm --prefix server run build
```

## Deployment root directories

- Frontend deployment root: `client`
- Backend deployment root: `server`

For the backend, install dependencies from `server/package.json` and run `npm run build`. The build command is `tsc -p tsconfig.json`.

## Important diagnostic

A build log mentioning `src/prisma.ts`, `src/routes/admin.ts`, `src/routes/public.ts`, or `@prisma/client` does not correspond to the source tree in this archive. This archive contains `src/config/database.ts`, `src/routes/admin.routes.ts`, and `src/routes/public.routes.ts`, and uses Mongoose. If those Prisma paths appear in a deployment log, check that the deployment is building the intended repository, commit, and root directory rather than an older/different backend.
