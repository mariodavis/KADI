import { scrapeIebcStatus } from "./engine/iebc";

export async function processJob(jobId: string) {
  return scrapeIebcStatus(jobId);
}
