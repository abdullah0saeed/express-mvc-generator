#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import promisesReadline from 'readline/promises';
import readline from 'readline';
import { stdin as input, stdout as output } from 'process';
import { runGenerator } from '../generator';

const args = process.argv.slice(2);

// If the user requests help, show usage instructions
if (args.includes('--help') || args.includes('-h')) {
  console.log(`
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

Examples:
  npx express-mvc my-express-app
  npx express-mvc my-folder --name custom-name
  npx express-mvc --prisma --db sqlite
  npx express-mvc my-drizzle-app --drizzle --db postgres
  npx express-mvc my-mongo-app --mongoose
  npx express-mvc my-plain-app --plain
  `);
  process.exit(0);
}

async function checkDirectoryEmptyAndConfirm(targetDir: string, force: boolean): Promise<boolean> {
  const resolvedPath = path.resolve(process.cwd(), targetDir);
  if (fs.existsSync(resolvedPath)) {
    const files = fs.readdirSync(resolvedPath);
    if (files.length > 0) {
      if (force) {
        console.warn('\x1b[33m⚠️  Warning: Target directory is not empty. Overwriting existing files due to --force flag.\x1b[0m');
        return true;
      }

      const isInteractive = process.stdin.isTTY && !process.env.CI;
      if (!isInteractive) {
        console.error('\x1b[31m❌ Error: Target directory is not empty. Use --force to overwrite existing files.\x1b[0m');
        return false;
      }

      const rl = promisesReadline.createInterface({ input, output });
      try {
        const answer = await rl.question(`\x1b[33m⚠️  Warning: Target directory '${targetDir}' is not empty. Overwrite existing files? (y/N): \x1b[0m`);
        rl.close();
        if (answer.trim().toLowerCase() === 'y' || answer.trim().toLowerCase() === 'yes') {
          return true;
        }
      } catch (e) {
        rl.close();
      }
      console.error('\x1b[31m❌ Scaffolding aborted by user.\x1b[0m');
      return false;
    }
  }
  return true;
}

async function runInteractiveSetup(
  initialDir: string,
  initialName?: string,
  initialOrm: 'prisma' | 'drizzle' | 'mongoose' | 'none' = 'none',
  hasOrmFlag: boolean = false,
  initialDb: 'sqlite' | 'postgres' | 'mysql' = 'postgres',
  hasDbFlag: boolean = false,
  force: boolean = false,
  initialAuth: boolean = false,
  hasAuthFlag: boolean = false
) {
  const rl = promisesReadline.createInterface({ input, output });
  try {
    console.log('\n✨ Welcome to express-mvc installer! ✨\n');

    // 1. Project Directory Step
    const defaultDir = initialDir || '.';
    const dirAnswer = await rl.question(`📁 Enter project directory (default: ${defaultDir}): `);
    const targetDir = dirAnswer.trim() || defaultDir;

    // 2. Project Name Step
    const dirBasename = targetDir === '.' ? 'express-mvc-app' : path.basename(path.resolve(targetDir));
    const defaultName = initialName || dirBasename;
    const nameAnswer = await rl.question(`🏷️  Enter project name (default: ${defaultName}): `);
    const projectName = nameAnswer.trim() || defaultName;

    // Close the text readline interface for the interactive menu keypress scanning
    rl.close();

    // 3. ORM Selection Step
    let selectedOrm: 'prisma' | 'drizzle' | 'mongoose' | 'none' = initialOrm;
    if (!hasOrmFlag) {
      const choiceIdx = await selectMenu(
        '🗄️  Select Database ORM/ODM:',
        [
          'None (Plain in-memory database)',
          'Prisma ORM (PostgreSQL / SQLite / MySQL)',
          'Drizzle ORM (PostgreSQL / SQLite / MySQL)',
          'Mongoose ODM (MongoDB)'
        ],
        0
      );
      if (choiceIdx === 1) {
        selectedOrm = 'prisma';
      } else if (choiceIdx === 2) {
        selectedOrm = 'drizzle';
      } else if (choiceIdx === 3) {
        selectedOrm = 'mongoose';
      } else {
        selectedOrm = 'none';
      }
    }

    // 4. Database Selection Step (Only for Prisma and Drizzle)
    let selectedDb: 'sqlite' | 'postgres' | 'mysql' = initialDb;
    if ((selectedOrm === 'prisma' || selectedOrm === 'drizzle') && !hasDbFlag) {
      const choiceIdx = await selectMenu(
        '💾 Select Database Provider:',
        ['PostgreSQL', 'SQLite', 'MySQL'],
        0
      );
      if (choiceIdx === 1) {
        selectedDb = 'sqlite';
      } else if (choiceIdx === 2) {
        selectedDb = 'mysql';
      } else {
        selectedDb = 'postgres';
      }
    }

    // 5. Authentication Step
    let selectedAuth = initialAuth;
    if (!hasAuthFlag) {
      const choiceIdx = await selectMenu(
        '🔐 Enable Authentication & Security (JWT, bcrypt, helmet, rate-limit)?',
        ['No', 'Yes'],
        0
      );
      if (choiceIdx === 1) {
        selectedAuth = true;
      }
    }

    // Check directory emptiness and prompt user if needed
    const proceed = await checkDirectoryEmptyAndConfirm(targetDir, force);
    if (!proceed) {
      process.exit(1);
    }

    // Call the generator
    await runGenerator(targetDir, projectName, selectedOrm, selectedDb, selectedAuth);
  } catch (err) {
    console.error('\n❌ Interactive setup aborted.');
    process.exit(1);
  }
}

async function selectMenu(
  question: string,
  options: string[],
  defaultIndex: number = 0
): Promise<number> {
  const stdin = process.stdin;
  const stdout = process.stdout;

  // If stdin is not a TTY (like Git Bash on Windows or pipeline wrappers), fallback to numbered standard inputs
  if (!stdin.isTTY) {
    const rl = promisesReadline.createInterface({ input: stdin, output: stdout });
    console.log(`\n${question}`);
    options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}) ${opt}`);
    });
    try {
      const answer = await rl.question(`Answer (1-${options.length}, default: ${defaultIndex + 1}): `);
      rl.close();
      const choice = parseInt(answer.trim(), 10);
      if (!isNaN(choice) && choice >= 1 && choice <= options.length) {
        return choice - 1;
      }
    } catch (e) {
      rl.close();
    }
    return defaultIndex;
  }

  // TTY flow with keypress selection (arrow keys, w/s/j/k, and number key shortcuts)
  return new Promise((resolve) => {
    let cursor = defaultIndex;

    readline.emitKeypressEvents(stdin);
    stdin.setRawMode(true);
    stdin.resume();

    // Hide terminal cursor
    stdout.write('\x1B[?25l');

    const render = () => {
      stdout.write(`\r\x1B[K\x1B[1m${question}\x1B[22m\n`);
      options.forEach((opt, idx) => {
        if (idx === cursor) {
          stdout.write(`\r\x1B[K  \x1B[36m❯\x1B[0m \x1B[36m${opt}\x1B[0m\n`);
        } else {
          stdout.write(`\r\x1B[K    ${opt}\n`);
        }
      });
      // Move cursor back to the start of the menu (up options.length + 1 lines)
      stdout.write(`\x1B[${options.length + 1}A`);
    };

    render();

    const onKeypress = (str: string, key: any) => {
      const keyName = key ? key.name : undefined;

      if (keyName === 'up' || str === 'w' || str === 'k') {
        cursor = cursor > 0 ? cursor - 1 : options.length - 1;
        render();
      } else if (keyName === 'down' || str === 's' || str === 'j') {
        cursor = cursor < options.length - 1 ? cursor + 1 : 0;
        render();
      } else if (keyName === 'return' || keyName === 'enter' || str === '\r' || str === '\n') {
        cleanup();
        stdout.write(`\x1B[${options.length + 1}B\r\n`);
        resolve(cursor);
      } else if ((key && key.ctrl && keyName === 'c') || str === '\u0003') {
        cleanup();
        stdout.write(`\x1B[${options.length + 1}B\r\n`);
        process.exit(130);
      } else {
        // Direct number selection fallback (1-9)
        const num = parseInt(str, 10);
        if (!isNaN(num) && num >= 1 && num <= options.length) {
          cursor = num - 1;
          render();
        }
      }
    };

    const cleanup = () => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener('keypress', onKeypress);
      stdout.write('\x1B[?25h'); // Show cursor
    };

    stdin.on('keypress', onKeypress);
  });
}

// Parse options
let projectNameOverride: string | undefined = undefined;
let targetDirInput = '.';
let hasParsedDir = false;
let orm: 'prisma' | 'drizzle' | 'mongoose' | 'none' = 'none';
let hasOrmFlag = false;
let dbInput: 'sqlite' | 'postgres' | 'mysql' = 'postgres';
let hasDbFlag = false;
let force = false;
let auth = false;
let hasAuthFlag = false;

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--name' || arg === '-n') {
    const nextArg = args[i + 1];
    if (nextArg && !nextArg.startsWith('-')) {
      projectNameOverride = nextArg;
      i++; // Skip the next arg
    } else {
      console.error('Error: Please provide a value for --name / -n option.');
      process.exit(1);
    }
  } else if (arg.startsWith('--name=')) {
    projectNameOverride = arg.substring('--name='.length);
  } else if (arg.startsWith('-n=')) {
    projectNameOverride = arg.substring('-n='.length);
  } else if (arg === '--prisma') {
    if (hasOrmFlag) {
      console.error('Error: Please specify only one ORM option: either --prisma, --drizzle, --mongoose, or --plain.');
      process.exit(1);
    }
    orm = 'prisma';
    hasOrmFlag = true;
  } else if (arg === '--drizzle') {
    if (hasOrmFlag) {
      console.error('Error: Please specify only one ORM option: either --prisma, --drizzle, --mongoose, or --plain.');
      process.exit(1);
    }
    orm = 'drizzle';
    hasOrmFlag = true;
  } else if (arg === '--mongoose') {
    if (hasOrmFlag) {
      console.error('Error: Please specify only one ORM option: either --prisma, --drizzle, --mongoose, or --plain.');
      process.exit(1);
    }
    orm = 'mongoose';
    hasOrmFlag = true;
  } else if (arg === '--plain') {
    if (hasOrmFlag) {
      console.error('Error: Please specify only one ORM option: either --prisma, --drizzle, --mongoose, or --plain.');
      process.exit(1);
    }
    orm = 'none';
    hasOrmFlag = true;
  } else if (arg === '--db') {
    const nextArg = args[i + 1];
    if (nextArg && (nextArg === 'sqlite' || nextArg === 'postgres' || nextArg === 'mysql')) {
      dbInput = nextArg;
      hasDbFlag = true;
      i++; // Skip the next arg
    } else {
      console.error('Error: Please provide a valid database provider: sqlite, postgres, or mysql.');
      process.exit(1);
    }
  } else if (arg.startsWith('--db=')) {
    const val = arg.substring('--db='.length);
    if (val === 'sqlite' || val === 'postgres' || val === 'mysql') {
      dbInput = val;
      hasDbFlag = true;
    } else {
      console.error('Error: Please provide a valid database provider: sqlite, postgres, or mysql.');
      process.exit(1);
    }
  } else if (arg === '--force' || arg === '-f') {
    force = true;
  } else if (arg === '--auth' || arg === '-a') {
    auth = true;
    hasAuthFlag = true;
  } else if (arg.startsWith('-')) {
    console.error(`Error: Unrecognized option '${arg}'`);
    process.exit(1);
  } else {
    // Treat the first non-option argument as target directory
    if (!hasParsedDir) {
      targetDirInput = arg;
      hasParsedDir = true;
    } else {
      console.error(`Error: Unexpected argument '${arg}'. Only one target directory is allowed.`);
      process.exit(1);
    }
  }
}

// Validation warning
if (hasOrmFlag && (orm === 'none' || orm === 'mongoose') && hasDbFlag) {
  console.warn('⚠️  Warning: Database provider option --db is ignored for Mongoose / Plain modes.');
}

async function main() {
  // Decide between direct run or interactive setup
  const isFullySpecified = hasParsedDir && hasOrmFlag;

  if (isFullySpecified) {
    const proceed = await checkDirectoryEmptyAndConfirm(targetDirInput, force);
    if (!proceed) {
      process.exit(1);
    }
    await runGenerator(targetDirInput, projectNameOverride, orm, dbInput, auth);
  } else {
    // Check if we are in a non-interactive environment (CI/CD) and cannot run interactive setup
    const isInteractive = process.stdin.isTTY && !process.env.CI;
    if (!isInteractive) {
      console.error('\x1b[31m❌ Error: Cannot run interactive setup in a non-interactive environment (CI/CD).\x1b[0m');
      console.error('\x1b[31mPlease fully specify the target directory and the ORM option (e.g., --plain, --prisma, etc.).\x1b[0m');
      console.log(`
Usage:
  npx express-mvc [project-directory] [options]

Required options for non-interactive:
  [project-directory]  The path to scaffold the project
  --prisma, --drizzle, --mongoose, or --plain

Example:
  npx express-mvc my-app --plain
      `);
      process.exit(1);
    }

    await runInteractiveSetup(
      hasParsedDir ? targetDirInput : '.',
      projectNameOverride,
      orm,
      hasOrmFlag,
      dbInput,
      hasDbFlag,
      force,
      auth,
      hasAuthFlag
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
