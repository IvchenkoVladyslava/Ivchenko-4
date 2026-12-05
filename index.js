const fs = require("fs");
const path = require("path");

function getNameFromArgs() {
  const args = process.argv.slice(2);
  const nameIndex = args.indexOf("--name");

  if (nameIndex !== -1 && args[nameIndex + 1] !== undefined) {
    return args[nameIndex + 1];
  }

  const inlineArg = args.find((arg) => arg.startsWith("--name="));
  if (inlineArg) {
    return inlineArg.slice("--name=".length);
  }

  return null;
}

function getNameFromEnv() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) {
    return null;
  }

  const content = fs.readFileSync(envPath, "utf8");
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const match = line.match(/^\s*NAME\s*=\s*(.*)\s*$/);
    if (match) {
      return match[1].replace(/^["']|["']$/g, "").trim();
    }
  }

  return null;
}

const name = getNameFromArgs() ?? getNameFromEnv() ?? "unknown user";
console.log(`Hello ${name}!`);
