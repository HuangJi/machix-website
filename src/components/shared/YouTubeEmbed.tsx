"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

interface YouTubeEmbedProps {
  url: string;
  title: string;
}

function extractVideoId(url: string): string {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ?? "";
}

export default function YouTubeEmbed({ url, title }: YouTubeEmbedProps) {
  const videoId = extractVideoId(url);

  if (!videoId) return null;

  return (
    <div className="aspect-video overflow-hidden rounded-sm">
      <LiteYouTubeEmbed id={videoId} title={title} />
    </div>
  );
}
