import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultVideo = path.join(root, "Create_a_second_ultra_photor_gwr_video_mvp.mp4");
const video = process.env.BRICK_VIDEO_PATH ? path.resolve(process.env.BRICK_VIDEO_PATH) : defaultVideo;
const outputDir = path.join(root, "public", "frames");
const manifestPath = path.join(outputDir, "manifest.json");
const force = process.argv.includes("--force") || process.env.FORCE_FRAME_EXTRACT === "1";
const tempFfmpeg = path.join(
  process.env.LOCALAPPDATA || "",
  "Temp",
  "WinGet",
  "Gyan.FFmpeg.Essentials.8.1.1",
  "extracted",
  "ffmpeg-8.1.1-essentials_build",
  "bin",
  "ffmpeg.exe"
);
const localFfmpeg = path.join(root, "tools", "ffmpeg", "ffmpeg.exe");
const localFfprobe = path.join(root, "tools", "ffmpeg", "ffprobe.exe");

const ffmpegBin = process.env.FFMPEG_PATH || (existsSync(localFfmpeg) ? localFfmpeg : existsSync(tempFfmpeg) ? tempFfmpeg : "ffmpeg");
const ffprobeBin = process.env.FFPROBE_PATH || (existsSync(localFfprobe) ? localFfprobe : "ffprobe");

function commandExists(command) {
  const result = spawnSync(command, ["-version"], { encoding: "utf8", shell: true });
  return result.status === 0;
}

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: "utf8", stdio: "pipe", shell: false });
  return result;
}

function parseRate(rate) {
  if (!rate || rate === "0/0") return 24;
  const [num, den] = rate.trim().split("/").map(Number);
  if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return 24;
  return num / den;
}

function getVideoMeta() {
  if (!commandExists(ffprobeBin)) {
    return getVideoMetaFromFfmpeg();
  }

  const result = run(ffprobeBin, [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=avg_frame_rate,width,height,nb_frames,duration",
    "-of",
    "json",
    video
  ]);

  if (result.status !== 0) {
    throw new Error(result.stderr || "ffprobe failed to read the video.");
  }

  const data = JSON.parse(result.stdout);
  const stream = data.streams?.[0] ?? {};
  const fps = parseRate(stream.avg_frame_rate);
  const duration = Number(stream.duration || 0);
  const estimatedFrames = Number(stream.nb_frames || Math.round(duration * fps) || 0);

  return {
    fps,
    width: Number(stream.width || 0),
    height: Number(stream.height || 0),
    duration,
    estimatedFrames
  };
}

function detectWebp() {
  const result = run(ffmpegBin, ["-hide_banner", "-encoders"]);
  return result.status === 0 && result.stdout.includes("libwebp");
}

function getVideoMetaFromFfmpeg() {
  const result = run(ffmpegBin, ["-hide_banner", "-i", video]);
  const text = `${result.stdout}\n${result.stderr}`;
  const dimensions = text.match(/,\s*(\d{3,5})x(\d{3,5})[\s,]/);
  const durationMatch = text.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const fpsMatch = text.match(/,\s*([0-9.]+)\s*fps[\s,]/);
  const duration = durationMatch
    ? Number(durationMatch[1]) * 3600 + Number(durationMatch[2]) * 60 + Number(durationMatch[3])
    : 0;
  const fps = fpsMatch ? Number(fpsMatch[1]) : 24;

  return {
    fps: Number.isFinite(fps) && fps > 0 ? fps : 24,
    width: dimensions ? Number(dimensions[1]) : 0,
    height: dimensions ? Number(dimensions[2]) : 0,
    duration,
    estimatedFrames: duration ? Math.round(duration * fps) : 0
  };
}

function currentManifestIsUsable() {
  if (!existsSync(manifestPath)) return false;
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    return Array.isArray(manifest.frames) && manifest.frames.length > 0 && existsSync(path.join(root, "public", manifest.frames[0]));
  } catch {
    return false;
  }
}

function printFallbackCommands() {
  const normalizedVideo = video.replaceAll("\\", "/");
  console.warn("");
  console.warn("FFmpeg/FFprobe were not found on PATH, so frames were not extracted.");
  console.warn("Install FFmpeg, then run one of these commands from the project root:");
  console.warn("");
  console.warn("  npm run extract-frames");
  console.warn("");
  console.warn("Equivalent manual WebP command:");
  console.warn(
    `  ffmpeg -i "${normalizedVideo}" -vf "scale='min(1920,iw)':-2" -vsync 0 -q:v 82 public/frames/frame_%04d.webp`
  );
  console.warn("");
  console.warn("PNG fallback command:");
  console.warn(`  ffmpeg -i "${normalizedVideo}" -vf "scale='min(1920,iw)':-2" -vsync 0 public/frames/frame_%04d.png`);
  console.warn("");
}

if (!existsSync(video)) {
  console.warn(`Video not found: ${video}`);
  console.warn("Set BRICK_VIDEO_PATH to the MP4 path, or place the MP4 at the project root.");
  process.exit(0);
}

mkdirSync(outputDir, { recursive: true });

if (!force && currentManifestIsUsable()) {
  console.log("Frame manifest already exists. Skipping extraction.");
  process.exit(0);
}

if (!commandExists(ffmpegBin)) {
  printFallbackCommands();
  process.exit(0);
}

const meta = getVideoMeta();
const useWebp = detectWebp();
const extension = useWebp ? "webp" : "png";
const pattern = path.join(outputDir, `frame_%04d.${extension}`);

console.log(`Extracting ${extension.toUpperCase()} frames at ${meta.fps.toFixed(3)} fps...`);

const args = [
  "-y",
  "-i",
  video,
  "-vf",
  "scale='min(1920,iw)':-2",
  "-vsync",
  "0"
];

if (useWebp) {
  args.push("-an", "-c:v", "libwebp", "-quality", "82", "-compression_level", "5", pattern);
} else {
  args.push("-an", "-compression_level", "9", pattern);
}

const extraction = spawnSync(ffmpegBin, args, { cwd: root, encoding: "utf8", stdio: "inherit", shell: false });
if (extraction.status !== 0) {
  process.exit(extraction.status ?? 1);
}

const frames = readdirSync(outputDir)
  .filter((file) => file.startsWith("frame_") && file.endsWith(`.${extension}`))
  .sort()
  .map((file) => `/frames/${file}`);

const manifest = {
  video: path.basename(video),
  format: extension,
  fps: meta.fps,
  width: meta.width,
  height: meta.height,
  duration: meta.duration,
  frameCount: frames.length,
  generatedAt: new Date().toISOString(),
  frames
};

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated ${frames.length} frames and public/frames/manifest.json`);
