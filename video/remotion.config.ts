import { Config } from '@remotion/cli/config';
import fs from 'fs';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(18);
Config.setPixelFormat('yuv420p');
Config.setConcurrency(process.env.REMOTION_CONCURRENCY ? Number(process.env.REMOTION_CONCURRENCY) : null);
// Use a locally installed Chrome Headless Shell when one is provided (for machines that cannot
// download Remotion's browser). Otherwise Remotion downloads its own on first render.
const browser = process.env.REMOTION_BROWSER || ['/opt/pw-browsers/chromium_headless_shell'].find(p => fs.existsSync(p));
if (browser) Config.setBrowserExecutable(browser);
