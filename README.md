# tsoa-issue-1862

This repository contains two copies of the same Express + TypeScript + tsoa project:

- `node22`
- `node24`

The goal is to show a behavior difference when running the exact same code with two different dependency sets.

## Issue ref

See https://github.com/lukeautry/tsoa/issues/1862

## Summary

- `node22` works: route generation succeeds and the server starts.
- `node24` still fails after bumping tsoa to `v7.0.0-alpha.0`: route generation crashes while resolving `JSONSchema7` types.

Both folders use the same `SchemaController` code. The notable dependency differences are:

- `node22`: `tsoa` 6.6.0 + `@types/node` 22.x
- `node24`: `tsoa` 7.0.0-alpha.0 + `@types/node` 24.x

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
- Exact output from `node24` (with `tsoa` `v7.0.0-alpha.0`):

```text
> tsoa spec-and-routes && tsx src/server.ts

There was a problem resolving type of 'Array<JSONSchema7Type>'.
There was a problem resolving type of 'JSONSchema7Array'.
There was a problem resolving type of 'JSONSchema7Type'.
There was a problem resolving type of 'JSONSchema7'.
Generate routes error.
 GenerateMetadataError: Could not find declarations for type 'Array<JSONSchema7Type>'. This might be a complex generic type that needs special handling.
    at calcReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:805:27)
    at TypeResolver.getReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:829:24)
    at TypeResolver.getModelInheritedProperties (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:1046:44)
    at TypeResolver.getModelReference (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:873:42)
    at calcReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:816:50)
    at TypeResolver.getReferenceType (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:829:24)
    at TypeResolver.resolveTypeReferenceNode (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:494:21)
    at TypeResolver.resolve (/tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:319:21)
    at /tsoa-issue-1862/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:88:92
    at Array.map (<anonymous>)
```

## Generate a diff between both folders

```sh
diff -ruN --exclude=node_modules --exclude=build --exclude=dist node22 node24 > node22-node24.diff```
