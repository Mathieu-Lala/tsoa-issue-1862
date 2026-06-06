# tsoa-bug

```sh
cd node22
npm install
npm run dev
> tsoa spec-and-routes && tsx src/server.ts

Server listening on http://localhost:3000
```

```sh
cd node24
npm install
npm run dev
> tsoa spec-and-routes && tsx src/server.ts

There was a problem resolving type of 'JSONSchema7Array'.
There was a problem resolving type of 'JSONSchema7Type'.
There was a problem resolving type of 'JSONSchema7'.
Generate routes error.
 TypeError: Cannot use 'in' operator to search for 'typeParameters' in undefined
    at TypeResolver.typeArgumentsToContext (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:911:49)
    at TypeResolver.getModelInheritedProperties (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:957:37)
    at TypeResolver.getModelReference (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:804:42)
    at calcReferenceType (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:747:50)
    at TypeResolver.getReferenceType (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:760:24)
    at TypeResolver.resolveTypeReferenceNode (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:466:21)
    at TypeResolver.resolve (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:291:21)
    at /tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:85:92
    at Array.map (<anonymous>)
    at TypeResolver.resolve (/tsoa-bug/node24/node_modules/@tsoa/cli/dist/metadataGeneration/typeResolver.js:84:47)
```

```sh
diff -ruN --exclude=node_modules node22 node24 > node22-node24.diff
```
