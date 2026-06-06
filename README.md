# tsoa-issue-1862

This repository contains two copies of the same Express + TypeScript + tsoa project:

- `node22`
- `node24`

The goal is to show a behavior difference when running the exact same code with two different dependency sets.

## Issue ref

See https://github.com/lukeautry/tsoa/issues/1862

## Summary

- `node22` works: route generation succeeds and the server starts.
- `node24` fails: tsoa crashes while resolving `JSONSchema7` types during route generation.

Both folders use the same `SchemaController` code. The notable dependency difference is `@types/node`:

- `node22`: `@types/node` 22.x
- `node24`: `@types/node` 24.x

## node22: working case

```sh
cd node22
npm install
npm run dev
```

Expected result:

- `tsoa spec-and-routes` completes
- server starts on `http://localhost:3000`

## node24: failing case

```sh
cd node24
npm install
npm run dev
```

Expected result:

- `tsoa spec-and-routes` fails before server startup.
- Exact output from `node24`:

```text
> tsoa spec-and-routes && tsx src/server.ts

There was a problem resolving type of 'JSONSchema7Array'.
There was a problem resolving type of 'JSONSchema7Type'.
There was a problem resolving type of 'JSONSchema7'.
Generate routes error.
 TypeError: Cannot use 'in' operator to search for 'typeParameters' in undefined
    at TypeResolver.typeArgumentsToContext (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:911:49)
    at TypeResolver.getModelInheritedProperties (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:957:37)
    at TypeResolver.getModelReference (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:804:42)
    at calcReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:747:50)
    at TypeResolver.getReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:760:24)
    at TypeResolver.resolveTypeReferenceNode (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:466:21)
    at TypeResolver.resolve (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:291:21)
    at /tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:85:92
    at Array.map (<anonymous>)
    at TypeResolver.resolve (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:84:47)
```

## Generate a diff between both folders

```sh
diff -ruN --exclude=node_modules node22 node24 > node22-node24.diff
```
