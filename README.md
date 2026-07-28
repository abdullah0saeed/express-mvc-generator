# express-mvc CLI

`express-mvc` is a lightweight command-line interface (CLI) tool designed to instantly scaffold production-ready **Express.js MVC TypeScript** applications. With a single command or an interactive setup wizard, it configures your directory structure, mounts standard security layers, integrates request validation, and bootstraps your database ORM.

---

## Quick Start

Generate a new application instantly using `npx`:

```bash
npx express-mvc my-new-app --plain --auth
```

Or run it without arguments to launch the **interactive setup wizard**:

```bash
npx express-mvc
```

---

## CLI Options & Usage

The CLI supports both interactive prompts and direct flag execution.

```text
Usage:
  npx express-mvc [project-directory] [options]

Options:
  -h, --help           Show this help message
  -f, --force          Overwrite existing files in non-empty directories without prompting
  -a, --auth           Enable Authentication & Security boilerplate (JWT, bcrypt, helmet, rate-limit)
  -n, --name <name>    Specify the name of the project for package.json (defaults to directory name)
  --prisma             Configure the project to use Prisma ORM (SQLite provider by default)
  --drizzle            Configure the project to use Drizzle ORM (SQLite/libsql provider by default)
  --mongoose           Configure the project to use Mongoose ODM (MongoDB provider)
  --plain              Scaffold a plain project with no database/ORM (in-memory mock DB by default)
  --db <provider>      Specify database provider: sqlite, postgres, mysql (for Prisma/Drizzle)
```

### Options Parsing Rules
- Argument values can be passed either as spaces or with equals signs (e.g. `--name my-app` or `--name=my-app`).
- Typos or unrecognized option flags starting with `-` will result in the CLI immediately aborting with an error to prevent silent setup misconfigurations.

---

## 🛠️ CLI Engine & Execution Guardrails

The CLI is engineered with safety and automation guardrails to ensure smooth developer workflows:

### 1. Project Name Sanitization
When scaffolding a project, the CLI automatically sanitizes folder names and `--name` overrides to ensure they comply with npm package naming rules (lowercase, alphanumeric, replaces spaces with hyphens, removes special characters).

### 2. Destructive Overwrite Prevention
If you target a directory that is not empty:
- **Interactive Terminal**: The CLI will pause and prompt for confirmation before modifying or overwriting any files.
- **Non-Interactive (CI/CD)**: The CLI will fail fast and abort with exit code `1` unless the `--force` / `-f` flag is explicitly provided.

### 3. CI/CD & Non-Interactive Detection
The CLI detects non-TTY terminals and CI/CD environments (via standard environment indicators). If not enough options are passed to complete a scaffolding run non-interactively, the CLI aborts and displays usage instructions instead of hanging the build pipeline.

---

## Local Development & Testing of the CLI

To customize or run tests on the CLI generator package locally:

### 1. Build the CLI Code
Install the devDependencies and compile TypeScript into the `dist` directory:
```bash
# Inside the express-mvc-generator root folder
npm install
npm run build
```

### 2. Direct Testing
Run the compiled JavaScript entrypoint directly:
```bash
node ./dist/bin/index.js test-directory --plain --auth --force
```

### 3. Global Symlink Testing
To test the binary globally across your machine:
```bash
npm link
```
Now the `express-mvc` command is globally linked to your local build. 

Unlink when finished testing:
```bash
npm unlink -g express-mvc
```
