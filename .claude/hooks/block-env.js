#!/usr/bin/env node
// PreToolUse hook: blocks Claude Code tools from touching .env files.
// Allows .env.example / .env.sample so Claude can still see variable names.
// Exit 2 = block the tool call; stderr is the reason Claude sees.

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  let data;
  try {
    data = JSON.parse(input);
  } catch {
    process.exit(0); // not JSON we understand: no decision
  }

  const t = data.tool_input || {};
  const text = [t.file_path, t.path, t.pattern, t.glob, t.command, t.notebook_path]
    .filter((v) => typeof v === 'string')
    .join('\n');

  // Matches .env, .env.local, .env.production, path/to/.env ...
  // but not .env.example, .env.sample, process.env or dotenv.
  const touchesEnv =
    /(^|[\s/\\"'=:(`])\.env(\.(?!example\b|sample\b)[\w.-]+)?(?=$|[\s/\\"';|&)<>`,])/im.test(text);

  if (touchesEnv) {
    process.stderr.write(
      `Blocked by .env guard: ${data.tool_name} tried to access a .env file. ` +
        `Secrets stay out of this session. Read .env.example for variable names instead.`,
    );
    process.exit(2);
  }
  process.exit(0);
});
