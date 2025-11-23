import React, { useEffect, useRef, useState } from 'react';
import Plyr from 'plyr';
import 'plyr/dist/plyr.css';

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  title?: string;
  onDurationChange?: (duration: number) => void;
  onViewTracked?: () => void;
}

export default function VideoPlayer({
  videoUrl,
  thumbnailUrl,
  title,
  onDurationChange,
  onViewTracked,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<Plyr | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasTrackedView, setHasTrackedView] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!videoRef.current) {
      setError('Video element not found');
      return;
    }

    if (!videoUrl) {
      setError('No video URL provided');
      return;
    }

    try {
      // Initialize Plyr player
      playerRef.current = new Plyr(videoRef.current, {
        controls: [
          'play-large',
          'play',
          'progress',
          'current-time',
          'mute',
          'volume',
          'captions',
          'settings',
          'pip',
          'airplay',
          'fullscreen',
        ],
        settings: ['quality', 'speed'],
        speed: {
          selected: 1,
          options: [0.5, 0.75, 1, 1.25, 1.5, 2],
        },
        tooltips: {
          controls: true,
          seek: true,
        },
        keyboard: {
          focused: true,
          global: false,
        },
        clickToPlay: true,
        hideControls: false,
        resetOnEnd: false,
        autoplay: false,
        autopause: true,
        loop: {
          active: false,
        },
        storage: {
          enabled: true,
          key: 'plyr',
        },
      });

      setError(null);

      const video = videoRef.current;

      // Track when duration is loaded
      const handleLoadedMetadata = () => {
        if (video.duration && onDurationChange) {
          onDurationChange(video.duration);
        }
      };

      // Track view when video starts playing
      const handlePlay = () => {
        setIsPlaying(true);
        if (!hasTrackedView && onViewTracked) {
          setHasTrackedView(true);
          onViewTracked();
        }
      };

      const handlePause = () => {
        setIsPlaying(false);
      };

      const handleError = (e: Event) => {
        console.error('Video error:', e);
        setError('Failed to load video. Check the URL or CORS settings.');
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);
      video.addEventListener('error', handleError);

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('pause', handlePause);
        video.removeEventListener('error', handleError);
        if (playerRef.current) {
          playerRef.current.destroy();
        }
      };
    } catch (err) {
      console.error('Plyr initialization error:', err);
      setError('Failed to initialize video player');
    }
  }, [videoUrl, onDurationChange, onViewTracked, hasTrackedView]);

  if (error) {
    return (
      <div className="w-full aspect-video bg-black rounded-lg flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-sm">{error}</p>
          <p className="text-gray-400 text-xs mt-2">Video URL: {videoUrl}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        className="w-full h-full"
        crossOrigin="anonymous"
        poster={thumbnailUrl}
        controls
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
