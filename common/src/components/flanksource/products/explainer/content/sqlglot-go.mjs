import { cmd, out, party, spin, step } from './lines.mjs';

const api = {
  id: 'api', label: 'Go API', icon: 'go', title: 'Read SQL in one dialect, write it in another',
  result: 'The row limit is one node in the tree, so SQL Server gets TOP and DuckDB gets LIMIT. If the library can’t write a statement safely in a dialect, it returns an error instead of something close. Full translation between databases isn’t a goal.',
  parties: [party('app', 'Your Go program', 'any service or CLI', 'go', 'client'), party('parser', 'Parser', 'pure Go', 'gear', 'proxy'), party('tree', 'Expression tree', 'every part is a node', 'tree', 'storage')],
  steps: [
    step('app', 'parser', 'file', 'Pass in a query', 'Say which dialect it’s written in.', 'ParseOne(sql, "tsql")'),
    step('parser', 'tree', 'tree', 'Build the tree', 'Anything the parser doesn’t know is an error, never a silent skip.', 'Select → Limit → From'),
    step('app', 'tree', 'search', 'Inspect or change it', 'Find tables, check columns or add a row limit without editing text.', '*Expression'),
    step('tree', 'app', 'database', 'Write it back', 'Choose the dialect you want to run.', 'Generate(tree, "duckdb")'),
  ],
  screen: {
    kind: 'vscode', title: 'main.go - query - Visual Studio Code', project: 'QUERY', folder: 'query', branch: 'main', file: 'main.go', fileIcon: 'go', language: 'go', mode: 'Go', path: 'main.go', changed: [],
    files: [{ name: 'main.go', icon: 'go', depth: 0, open: true }, { name: 'go.mod', icon: 'go', depth: 0 }, { name: 'go.sum', icon: 'go', depth: 0 }],
    code: [
      'tree, err := sqlglot.ParseOne(', '    "SELECT TOP 500 name FROM users", "tsql")', 'if err != nil {', '    log.Fatal(err)', '}', 'for _, dialect := range []string{"tsql", "duckdb"} {',
      '    sql, err := sqlglot.Generate(tree, dialect)', '    if err != nil {', '        log.Fatal(err)', '    }', '    fmt.Println(dialect, sql)', '}',
    ],
    lines: [cmd(2, 'go run .'), out(3, ['cyan', 'tsql '], 'SELECT ', ['yellow', 'TOP 500'], ' name FROM users'), out(3, ['cyan', 'duckdb '], 'SELECT name FROM users ', ['yellow', 'LIMIT 500'])],
  },
  aside: {
    kind: 'tree', title: 'The parsed query', caption: 'TOP 500 is stored as a limit, whatever the dialect called it.',
    nodes: [
      { depth: 0, icon: 'search', title: 'Select', at: 1 }, { depth: 1, icon: 'table', title: 'Column', value: 'name', at: 1 }, { depth: 1, icon: 'layers', title: 'Limit', value: '500', at: 1 },
      { depth: 1, icon: 'files', title: 'From', at: 1 }, { depth: 2, icon: 'table', title: 'Table', value: 'users', at: 1 },
    ],
  },
};

const validate = {
  id: 'validate', label: 'Check a query', icon: 'shield', title: 'Stop the wrong kind of statement',
  result: 'This checks what kind of statement it is, not whether it’s safe. A query can still call a function that changes data, so keep using a read-only database account as well.',
  parties: [party('source', 'Query', 'from a person or an AI', 'agent', 'client'), party('cli', 'sqlglot', 'command or library', 'terminal', 'proxy'), party('db', 'Your database', 'runs what you allow', 'database', 'storage')],
  steps: [
    step('source', 'cli', 'file', 'Send a query', 'Pass it as an argument, a file or standard input.', 'query.sql'),
    step('cli', 'cli', 'tree', 'Parse one statement', 'The whole statement is read, not searched for keywords.', 'valid (Select)'),
    step('source', 'cli', 'bug', 'Send an update', 'The same command, with a statement that writes.', 'UPDATE users …'),
    step('cli', 'source', 'shield', 'Refuse it', 'The message names the statement, and the exit code stops your script.', 'exit 1'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'app: zsh', folder: 'app', branch: 'main',
    lines: [
      cmd(0, 'sqlglot validate --file query.sql'), out(1, ['green', 'valid (Select)']),
      cmd(2, `sqlglot validate "UPDATE users SET name = 'x'"`), out(3, ['red', 'neutral: expected a single query, got Update']),
      cmd(3, 'sqlglot format --file query.sql'), out(3, 'select u.name,'), out(3, '  count(*) as orders'), out(3, 'from users u'), out(3, 'join orders o'), out(3, '  on o.user_id = u.id'), out(3, "where o.status = 'paid'"), out(3, 'group by u.name'),
    ],
  },
};

const migrate = {
  id: 'apply', label: 'Apply a migration', icon: 'play', title: 'Plan it, read it, then apply it',
  result: 'Apply checks that the database still matches the plan. If something changed in between, it stops and asks you to plan again. On PostgreSQL and SQLite, a saved plan also needs your approval for each deletion. Applying with -y skips that and approves them all.',
  parties: [party('schema', 'Schema file', 'what you want', 'file', 'client'), party('cli', 'sqlglot migrate', 'works out the SQL', 'terminal', 'proxy'), party('db', 'Database', 'PostgreSQL, SQLite, SQL Server', 'database', 'storage')],
  steps: [
    step('schema', 'cli', 'diff', 'Describe the table', 'Add the column to the file. You don’t write the ALTER statement.', 'items.hcl'),
    step('cli', 'db', 'search', 'Read the database', 'The target is compared with your file and left as it is.', 'inspect'),
    step('cli', 'schema', 'checklist', 'Review the plan', 'The plan is a file you can read, share and check offline.', 'plan.json'),
    step('cli', 'db', 'play', 'Apply that plan', 'The reviewed file runs, not a fresh guess.', 'migrate apply'),
    step('db', 'cli', 'check', 'Confirm the result', 'Existing rows stay. The new column starts empty.', 'applied'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'inventory: zsh', folder: 'inventory',
    lines: [
      cmd(0, 'sqlglot migrate plan --dsn ./inventory.db --bundle ./schema --out ./plan.json'), spin(1, 2, 'Plan migration bundle'),
      out(2, 'Plan for sqlite schema main'), out(2, ['green', '  + ALTER TABLE `items` ADD COLUMN `notes` text NULL']), out(2, 'Plan: 1 steps ', ['green', '(0 destructive).']), out(2, ['dim', 'Plan saved to ./plan.json']),
      cmd(3, 'sqlglot migrate apply --dsn ./inventory.db ./plan.json'), out(4, ['green', '✓ '], 'Validate reviewed migration'), out(4, ['green', '✓ '], 'add column main.items.notes: Applied'),
    ],
  },
  aside: {
    kind: 'code', title: 'schema/items.hcl', icon: 'file', language: 'tsx', changed: [14, 15, 16, 17],
    code: ['schema "public" {}', '', 'table "items" {', '  schema = schema.public', '', '  column "id" {', '    type = integer', '    null = false', '  }', '  column "label" {', '    type = text', '    null = false', '  }', '  column "notes" {', '    type = text', '    null = true', '  }', '}'],
  },
};

const rerun = {
  id: 'rerun', label: 'Rerun what’s affected', icon: 'sync', title: 'Change one script, and its dependents follow',
  result: 'Scripts with nothing changed are left alone, unless you mark one to run every time. Applying script plans works on SQL Server. On PostgreSQL, a bundle with scripts gives you a preview only.',
  parties: [party('scripts', 'SQL scripts', 'views, procedures, data', 'files', 'client'), party('cli', 'sqlglot migrate', 'works out what to rerun', 'terminal', 'proxy'), party('db', 'SQL Server', 'remembers what ran', 'server', 'storage')],
  steps: [
    step('scripts', 'cli', 'diff', 'Change one script', 'You edit the view that other scripts build on.', '010_item_labels.sql'),
    step('cli', 'db', 'history', 'Compare with the last run', 'The database holds a record of each script, its inputs and what it read.', 'source-changed'),
    step('cli', 'cli', 'tree', 'Follow the dependencies', 'Scripts that depend on it run again, and so do the ones that depend on those.', 'script-dependency-changed'),
    step('db', 'cli', 'search', 'Check the data they read', 'A script also runs again when a query it reads from gives a new answer.', 'read-changed'),
    step('cli', 'db', 'play', 'Apply only those', 'Four scripts run, in order. The other five don’t. If anything moved since the plan, it stops first.', 'migrate apply'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'inventory: zsh', folder: 'inventory',
    lines: [
      cmd(0, 'sqlglot migrate plan --dsn connection://inventory --bundle ./db --out ./plan.json'),
      out(1, 'Post-deployment scripts'), out(1, ['yellow', '  ~ re-run   '], '010_item_labels.sql  ', ['dim', 'source-changed']),
      out(2, ['yellow', '  ~ re-run   '], '020_item_report.sql  ', ['dim', 'script-dependency-changed']), out(2, ['yellow', '  ~ re-run   '], '030_item_export.sql  ', ['dim', 'script-dependency-changed']),
      out(3, ['yellow', '  ~ re-run   '], '040_region_seed.sql  ', ['dim', 'read-changed']), out(3, ['yellow', '      ~ reads '], 'SELECT Region FROM dbo.Settings  ', ['yellow', '"EU" → "US"']),
      out(3, 'Plan: 0 to run, 4 to re-run, 0 blocked, 5 unchanged.'),
      cmd(4, 'sqlglot migrate apply --dsn connection://inventory ./plan.json'),
    ],
  },
  aside: {
    kind: 'tree', title: 'Why each script runs', caption: 'Name a dependency in a script’s header with -- dependsOn. Reads are worked out from the SQL.',
    nodes: [
      { depth: 0, icon: 'diff', title: '010_item_labels.sql', value: 'you changed it', at: 0 }, { depth: 1, icon: 'file', title: '020_item_report.sql', value: 'depends on 010', at: 2 },
      { depth: 2, icon: 'file', title: '030_item_export.sql', value: 'depends on 020', at: 2 }, { depth: 0, icon: 'table', title: 'dbo.Settings', value: 'EU → US', at: 3 },
      { depth: 1, icon: 'file', title: '040_region_seed.sql', value: 'reads it', at: 3 },
    ],
  },
};

export default {
  eyebrow: 'How it works', heading: 'Apply what you reviewed.', muted: 'Rerun what it affects.',
  intro: 'sqlglot-go reads your SQL as a tree, not as text. That’s how it can plan a migration, work out which scripts a change reaches, and check a query before it runs.',
  sequences: [migrate, rerun, validate, api],
};
