import { getAppConfig } from "@template/config";
import { createExampleJobName } from "./jobs.js";

const config = getAppConfig();

console.log(`Worker booted for ${config.appUrl}`);
console.log(`Example job: ${createExampleJobName("bootstrap")}`);
