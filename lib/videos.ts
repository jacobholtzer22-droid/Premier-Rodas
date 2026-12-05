// Facebook-sourced job clips (2026-12-04). See PHOTOS.md. Files: public/videos/fb-NN.mp4 + fb-NN.jpg poster.
export type FbVideo = { src: string; poster: string; w: number; h: number };

export const VIDEO_GROUPS: { label: string; videos: FbVideo[] }[] = [
  {
    label: 'Landscaping',
    videos: [
      // Clay's own files, texted 2026-12-05 (full quality)
      { src: '/videos/job-05.mp4', poster: '/videos/job-05.jpg', w: 720, h: 1280 },
      { src: '/videos/job-02.mp4', poster: '/videos/job-02.jpg', w: 720, h: 1280 },
      { src: '/videos/job-06.mp4', poster: '/videos/job-06.jpg', w: 720, h: 1280 },
      { src: '/videos/job-04.mp4', poster: '/videos/job-04.jpg', w: 720, h: 1280 },
      { src: '/videos/job-03.mp4', poster: '/videos/job-03.jpg', w: 720, h: 1280 },
      { src: '/videos/job-01.mp4', poster: '/videos/job-01.jpg', w: 720, h: 1280 },
      { src: '/videos/fb-01.mp4', poster: '/videos/fb-01.jpg', w: 540, h: 960 },
      { src: '/videos/fb-02.mp4', poster: '/videos/fb-02.jpg', w: 540, h: 960 },
      { src: '/videos/fb-03.mp4', poster: '/videos/fb-03.jpg', w: 540, h: 960 },
      { src: '/videos/fb-04.mp4', poster: '/videos/fb-04.jpg', w: 540, h: 960 },
      { src: '/videos/fb-05.mp4', poster: '/videos/fb-05.jpg', w: 540, h: 960 },
      { src: '/videos/fb-06.mp4', poster: '/videos/fb-06.jpg', w: 540, h: 960 },
      { src: '/videos/fb-07.mp4', poster: '/videos/fb-07.jpg', w: 540, h: 960 },
      { src: '/videos/fb-08.mp4', poster: '/videos/fb-08.jpg', w: 540, h: 960 },
      { src: '/videos/fb-09.mp4', poster: '/videos/fb-09.jpg', w: 540, h: 960 },
      { src: '/videos/fb-10.mp4', poster: '/videos/fb-10.jpg', w: 540, h: 960 },
      { src: '/videos/fb-11.mp4', poster: '/videos/fb-11.jpg', w: 540, h: 960 },
      { src: '/videos/fb-12.mp4', poster: '/videos/fb-12.jpg', w: 540, h: 960 },
      { src: '/videos/fb-13.mp4', poster: '/videos/fb-13.jpg', w: 540, h: 960 },
      { src: '/videos/fb-14.mp4', poster: '/videos/fb-14.jpg', w: 540, h: 960 },
      { src: '/videos/fb-15.mp4', poster: '/videos/fb-15.jpg', w: 540, h: 960 },
      { src: '/videos/fb-16.mp4', poster: '/videos/fb-16.jpg', w: 960, h: 540 },
      { src: '/videos/fb-17.mp4', poster: '/videos/fb-17.jpg', w: 540, h: 960 },
      { src: '/videos/fb-18.mp4', poster: '/videos/fb-18.jpg', w: 540, h: 960 },
      { src: '/videos/fb-19.mp4', poster: '/videos/fb-19.jpg', w: 960, h: 540 },
      { src: '/videos/fb-20.mp4', poster: '/videos/fb-20.jpg', w: 720, h: 404 },
    ],
  },
  {
    label: 'Lawn maintenance',
    videos: [
      { src: '/videos/fb-21.mp4', poster: '/videos/fb-21.jpg', w: 540, h: 960 },
      { src: '/videos/fb-22.mp4', poster: '/videos/fb-22.jpg', w: 960, h: 540 },
      { src: '/videos/fb-23.mp4', poster: '/videos/fb-23.jpg', w: 720, h: 408 },
      { src: '/videos/fb-24.mp4', poster: '/videos/fb-24.jpg', w: 540, h: 960 },
      { src: '/videos/fb-25.mp4', poster: '/videos/fb-25.jpg', w: 720, h: 404 },
      { src: '/videos/fb-26.mp4', poster: '/videos/fb-26.jpg', w: 720, h: 404 },
      { src: '/videos/fb-27.mp4', poster: '/videos/fb-27.jpg', w: 540, h: 960 },
    ],
  },
  {
    label: 'Fall cleanups',
    videos: [
      { src: '/videos/fb-28.mp4', poster: '/videos/fb-28.jpg', w: 960, h: 540 },
      { src: '/videos/fb-29.mp4', poster: '/videos/fb-29.jpg', w: 540, h: 960 },
      { src: '/videos/fb-30.mp4', poster: '/videos/fb-30.jpg', w: 540, h: 960 },
      { src: '/videos/fb-31.mp4', poster: '/videos/fb-31.jpg', w: 540, h: 960 },
    ],
  },
  {
    label: 'Snow & ice management',
    videos: [
      { src: '/videos/fb-32.mp4', poster: '/videos/fb-32.jpg', w: 540, h: 960 },
      { src: '/videos/fb-33.mp4', poster: '/videos/fb-33.jpg', w: 538, h: 960 },
      { src: '/videos/fb-34.mp4', poster: '/videos/fb-34.jpg', w: 540, h: 960 },
      { src: '/videos/fb-35.mp4', poster: '/videos/fb-35.jpg', w: 540, h: 960 },
    ],
  },
];

export const VIDEO_COUNT = VIDEO_GROUPS.reduce((n, g) => n + g.videos.length, 0);
