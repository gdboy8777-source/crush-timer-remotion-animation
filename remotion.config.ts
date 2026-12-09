import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(88);
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setCrf(20);
