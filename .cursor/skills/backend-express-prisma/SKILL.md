---
name: backend-express-prisma
description: Follows node stater Express + Prisma backend structure when adding or modifying code. Includes full folder structure for creating new projects. Documents route → service → repository, asyncHandler, ErrorCodes, and Prisma. When reviewing, recommends improvements. Use when working in node stater, adding API endpoints, or scaffolding a new backend with Express and Prisma.
---

# Backend Express + Prisma

## Folder structure (use for new projects — strictly follow)

```
project-root/
  app/
    index.ts                 # Express app, middleware, mount routes at /api
    migration.ts             # Optional: custom migration/seed runner
    client/
      prisma.ts              # Single PrismaClient instance
      redis.ts               # Optional: Redis client
      s3.ts                  # Optional: AWS S3
      sqs.ts                 # Optional: AWS SQS
    constants/
      migrationData/         # Optional: seed data (roles, companies, etc.)
    helpers/
      emailHelper.ts
      passwordHelper.ts
      tokenHelper.ts
      validators.ts          # express-validator rule sets
    interfaces/
      global.ts              # RequestExtended, shared types
    middleware/
      authMiddleware.ts     # isAuthenticated, etc.
      ratelimiter.ts
    repository/
      userRepository.ts     # Prisma queries only; camelCase names
      ...
    resources/
      dbChangeLog.ts         # Optional: migration tracking
      migrations/            # Optional: data migrations (01-*, 02-*)
    routes/
      index.ts               # Mount all routers; notFound + customError last
      auth.ts
      ...
    services/
      authService.ts         # Business logic; calls repository/client
      ...
    templates/
      email/                 # Optional: email templates
    utils/
      async-handler.ts       # Wrap route handlers; validationResult + BaseResponse
      errorHandler.ts        # customError, notFound, ApiException
      logger.ts
      response.ts            # ErrorCodes, BaseResponse, ValidationMessages
      ...
  prisma/
    schema.prisma
    migrations/
  package.json
  tsconfig.json
  .env
```

- **Routes** mount under `/api` in `app/routes/index.ts`. Each route file: `router.use("/auth", authRouter)` then `router.use(notFound); router.use(customError);` last.
- **New API**: Add route in `app/routes/` → mount in `app/routes/index.ts` → add service in `app/services/` → add or reuse repository in `app/repository/`. Handlers: `asyncHandler(async (req) => service.method(req))`.
- **Response**: Success — return value from handler (asyncHandler sends `BaseResponse(result)`). Errors — throw `ApiException({ ...ErrorCodes.XXX, errorDescription? })` from `app/utils/response.ts`.
- **Validation**: Attach `express-validator` rules to route; asyncHandler checks `validationResult(req)` and throws on failure.
- **Prisma**: Import from `app/client/prisma.ts` only; use inside repositories, not in routes.

## Improvements to flag when reviewing or suggesting

- **Naming**: Consistent camelCase (e.g. `invitationService.ts` not `invitationservice.ts`).
- **Config**: Centralize env in a config module instead of scattered `process.env`.
- **Error codes**: Deduplicate repeated codes; use unique code per error type.
- **Structure**: Route → service → repository; no business logic in routes; no Prisma in routes.
