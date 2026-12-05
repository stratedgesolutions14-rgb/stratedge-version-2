# Create a new feature

The feature name is: $ARGUMENTS
(If empty, ask the user for the feature name.)

## Steps
1. Convert the name to kebab-case for the folder (e.g. "User Profile" → `user-profile`).
2. If `app/<feature>/` already exists, stop and ask the user what to do.
3. Create this structure:

   app/<feature>/
   ├── page.tsx
   ├── _components/<Feature>View.tsx
   ├── _hooks/use<Feature>.ts
   ├── _queries/use<Feature>Query.ts
   ├── _services/<feature>.service.ts
   └── _types/<feature>.types.ts

4. `page.tsx` only imports and renders `<Feature>View`. No logic.
5. Use the `@/` import alias.
6. Follow the naming rules in CLAUDE.md.
7. Run `pnpm lint` and fix any errors.
8. Show the user the created folder tree.