# Match Centre: create it or copy it (P2, module 4, task 9)

Task 9 of module 4 makes the `matchcentre/` project. Run the commands below in
Git Bash, in task 9's folder. First run `git pull` in `~/mern-v3-kit`.

## Create it yourself

Core level. These commands make `matchcentre/`, a Vite project with React and
TypeScript, with the scripts `dev`, `build` and `test`. `npm test` runs every
`src/**/*.test.ts` file once.

```bash
npm create vite@latest matchcentre -- --template react-ts --no-interactive
cd matchcentre
npm install
npm install -D vitest
npm pkg set scripts.test="vitest run"
```

The last four commands run inside `matchcentre/`, so you are there already
when you reach task 9's step 3: skip its `cd matchcentre`.
`npm test` says `No test files found` until task 10 adds `src/score.test.ts`.
That is expected. The type check of task 10 is
`npx tsc -p tsconfig.app.json --noEmit`; the template's `tsconfig.app.json`
supports it.

## Copy the Guided starter

Guided level. Copy this folder in as `matchcentre/`, then go on with task 9's
step 3 (`cd matchcentre`, `npm install`, `npm run dev`):

```bash
cp -r ~/mern-v3-kit/starters/p02-matchcentre matchcentre
```

The starter is the same project with the set-up done, plus stubs with
`TODO(task NN)` marks. Its `STARTER.md` lists what is included and every
TODO. This `README.md` comes along with the copy: you replace it with your own
in task 16, the wrap-up.

Copy the starter only once, in task 9. From task 10 on, you copy your own
`matchcentre/` folder forward with `tar`, as in P1, without `node_modules/`
and `dist/`.
