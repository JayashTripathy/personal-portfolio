"use client";

import type { Track } from "@/constants/tracks";
import { useRef, useState } from "react";
import {
  FaApple,
  FaBackwardStep,
  FaForwardStep,
  FaPause,
  FaPlay,
} from "react-icons/fa6";

type MusicPlayerProps = {
  tracks: Track[];
};

type Status = "paused" | "loading" | "playing" | "error" | "unsupported";

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

const stepButton =
  "p-2 text-muted-foreground hover:text-foreground transition-colors touch-manipulation";

const seekBar = [
  "mt-2.5 mb-1 block h-1 w-full appearance-none rounded-full cursor-pointer disabled:cursor-default",
  "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground",
  "[&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-foreground",
  "disabled:[&::-webkit-slider-thumb]:opacity-0 disabled:[&::-moz-range-thumb]:opacity-0",
].join(" ");

const MusicPlayer = ({ tracks }: MusicPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("paused");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const track = tracks[index];
  const progress = duration > 0 ? (time / duration) * 100 : 0;
  const statusText =
    status === "unsupported"
      ? "Unsupported browser"
      : status === "error"
        ? "Couldn't load preview"
        : duration > 0
          ? `${formatTime(time)} / ${formatTime(duration)}`
          : "30-second preview";
  const isActive = status === "playing" || status === "loading";

  const play = (audio: HTMLAudioElement) => {
    // Apple's previews are AAC, which some embedded browsers can't decode.
    if (!audio.canPlayType('audio/mp4; codecs="mp4a.40.2"')) {
      setStatus("unsupported");
      return;
    }
    setStatus("loading");
    audio.play().catch((error: unknown) => {
      // Switching or pausing mid-load rejects the earlier request.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    });
  };

  const select = (nextIndex: number, autoplay: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;
    setIndex(nextIndex);
    setTime(0);
    setDuration(0);
    audio.src = tracks[nextIndex].preview;
    if (autoplay) play(audio);
    else setStatus("paused");
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isActive) {
      audio.pause();
      setStatus("paused");
    } else if (!audio.src || status === "error") {
      select(index, true);
    } else {
      play(audio);
    }
  };

  const step = (offset: number) =>
    select((index + offset + tracks.length) % tracks.length, isActive);

  const seek = (seconds: number) => {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  };

  if (!track) return null;

  return (
    <section aria-label="Music player" className="py-8 px-6 sm:px-8">
      {/* biome-ignore lint/a11y/useMediaCaption: short song previews */}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => setStatus("playing")}
        onEnded={() => select((index + 1) % tracks.length, true)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />

      <div className="grid grid-cols-9 gap-1.5 sm:gap-3">
        {tracks.map((item, itemIndex) => (
          <button
            key={item.preview}
            type="button"
            onClick={() =>
              itemIndex === index ? toggle() : select(itemIndex, true)
            }
            aria-label={`${item.title} by ${item.artist}`}
            aria-current={itemIndex === index}
            title={`${item.title} — ${item.artist}`}
            className={`aspect-square overflow-hidden rounded-sm sm:rounded-md bg-secondary transition duration-300 touch-manipulation ${
              itemIndex === index
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                : "grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
            }`}
          >
            <img
              src={item.cover}
              alt=""
              width={200}
              height={200}
              loading="lazy"
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex items-center -ml-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous track"
            className={stepButton}
          >
            <FaBackwardStep className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={isActive ? "Pause" : "Play"}
            className="mx-1 grid size-10 place-items-center rounded-full border bg-secondary/50 hover:bg-secondary transition-colors touch-manipulation"
          >
            {isActive ? (
              <FaPause
                className={`size-3.5 ${status === "loading" ? "animate-pulse" : ""}`}
                aria-hidden="true"
              />
            ) : (
              <FaPlay className="size-3.5 translate-x-px" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next track"
            className={stepButton}
          >
            <FaForwardStep className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm" aria-live="polite">
            {track.title}
            <span className="text-muted-foreground"> — {track.artist}</span>
          </p>
          <input
            type="range"
            min={0}
            max={duration || 1}
            step="any"
            value={time}
            disabled={duration === 0}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Seek"
            aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
            style={{
              background: `linear-gradient(to right, var(--primary) ${progress}%, var(--secondary) ${progress}%)`,
            }}
            className={seekBar}
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span className="whitespace-nowrap tabular-nums">
              {statusText}
            </span>
            <a
              href={track.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1 hover:text-foreground transition-colors"
            >
              <FaApple className="size-3" aria-hidden="true" />
              <span>
                <span className="hidden sm:inline">Full song on </span>Apple Music
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicPlayer;
