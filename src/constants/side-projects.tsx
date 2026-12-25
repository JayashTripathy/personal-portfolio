import React from "react";

export type SideProject = {
  name: string;
  tagline: string;
  description: React.ReactNode;
  link: string;
};

export const SIDE_PROJECTS: SideProject[] = [
  {
    name: "camkit",
    tagline: "A fake RTSP camera in one command",
    description: (
      <span>
        Turn an MP4 into a camera that your player, recorder or VMS can connect
        to, log in to and discover over ONVIF. It's a single ~1 MB Rust binary
        that copies packets instead of re-encoding them, so each stream takes
        about{" "}
        <span className="text-foreground font-medium">
          0.5% of a CPU core and 4 MB of memory
        </span>
        . It can also simulate camera faults, and check, watch and record real
        cameras, all without ffmpeg or GStreamer.
      </span>
    ),
    link: "https://camkit-docs.vercel.app/",
  },
  {
    name: "Qlips",
    tagline: "Scroll-stopping video effects, rendered in the browser",
    description: (
      <span>
        Turn a word, photos or video clips into short effect clips for Reels,
        Shorts and TikToks: highlighted headlines, ransom-note letters, torn
        paper, film burns, light leaks and more. Everything renders{" "}
        <span className="text-foreground font-medium">
          on-device using the GPU
        </span>{" "}
        and exports straight to MP4 at up to 60 fps, with no uploads and no
        render queue.
      </span>
    ),
    link: "https://qlips.pages.dev/",
  },
];
