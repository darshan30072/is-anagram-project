# is-anagram-project

This project implements an `isAnagram(a, b, options)` function that checks whether two strings are anagrams.

## Project structure

```
is-anagram-project/
├─ .github/
│  └─ workflows/ci.yml
├─ __tests__/
│  └─ isAnagram.test.js
├─ src/
│  └─ isAnagram.js
├─ package.json
└─ README.md
```

## How to run locally

1. Extract the ZIP.
2. In the project root, run:
   ```
   npm install
   npm test
   ```
3. Tests are executed with Jest.

## Notes about GitHub Actions
- The workflow runs on `push` and `pull_request` to `main`/`master`.
- It uses Node.js 18 and runs `npm ci` followed by `npm test`.