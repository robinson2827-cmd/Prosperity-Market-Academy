/* Finished videos. Add one line per video ONLY when the video really exists.
   Key: module id + "-v" + the video's number in that module (see docs/videos/VIDEO-LIST.md).
   Ways to add a video:
     Bunny Stream (course videos): 'investor-1-v1': {bunny:true},
       Written by video/scripts/upload-bunny.mjs; do not add these by hand. The Bunny id and the
       transcript stay in the database, and the video-access function hands out a signed link
       only to accounts allowed to watch (free modules: any account; otherwise the course).
     YouTube:  'investor-1-v1': {yt:'VIDEO_ID'},
     Own file: 'investor-1-v1': {src:'videos/investor-1-v1.mp4', vtt:'videos/investor-1-v1.vtt'},
   Optional: tr:'videos/investor-1-v1.txt' links a transcript. Own files must have captions (vtt).
   Until a key is listed here, the site keeps showing that video as "planned". */
const VIDEOS={
};
