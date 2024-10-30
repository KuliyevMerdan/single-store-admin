import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageJsonPath = path.resolve(__dirname, "package.json");
const metaJsonPath = path.resolve(__dirname, "public", "meta.json");

const incrementVersion = (version) => {
  const versionParts = version.split(".").map(Number);
  versionParts[2]++;
  return versionParts.join(".");
};

fs.readFile(packageJsonPath, "utf8")
  .then((data) => {
    const packageJson = JSON.parse(data);
    const currentVersion = packageJson.version;

    const newVersion = incrementVersion(currentVersion);
    packageJson.version = newVersion;

    return fs
      .writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2), "utf8")
      .then(() => newVersion);
  })
  .then((newVersion) => {
    const metaJson = {
      version: newVersion,
    };

    return fs.writeFile(
      metaJsonPath,
      JSON.stringify(metaJson, null, 2),
      "utf8"
    );
  })
  .then(() => {
    console.log(
      "Version updated successfully in both package.json and meta.json"
    );
  })
  .catch((err) => {
    console.error("Error:", err);
  });
