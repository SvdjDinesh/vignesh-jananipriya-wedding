import { useEffect, useRef, useState } from "react";
import { VolumeX } from "lucide-react";

const MusicPlayer = ({ audioUrl, isOpened = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.5;
    audio.src = audioUrl;
    audio.onerror = () => {
      if (audio.src.includes("/assets/music.mp3")) {
        console.log("Fallback audio to /music.mp3");
        audio.src = `${import.meta.env.BASE_URL}music.mp3`;
      }
    };
    audioRef.current = audio;

    const tryPlay = () => {
      if (!document.hidden && audioRef.current && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            removeListeners();
          })
          .catch((error) => {
            console.log("Autoplay waiting for user gesture...", error);
            setIsPlaying(false);
          });
      }
    };
    const removeListeners = () => {
      document.removeEventListener("click", tryPlay);
      document.removeEventListener("touchstart", tryPlay);
      document.removeEventListener("pointerdown", tryPlay);
      document.removeEventListener("keydown", tryPlay);
    };

    if (isOpened) {
      tryPlay();
      document.addEventListener("click", tryPlay);
      document.addEventListener("touchstart", tryPlay);
      document.addEventListener("pointerdown", tryPlay);
      document.addEventListener("keydown", tryPlay);
    }
    return () => {
      removeListeners();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioUrl, isOpened]);

  useEffect(() => {
    const pause = () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    };
    const handleVisibility = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", pause);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", pause);
    };
  }, []);

  useEffect(() => {
    if (isOpened && !document.hidden && audioRef.current && audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isOpened]);

  if (!isOpened) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center">
      <button
        onClick={(event) => {
          event.stopPropagation();
          if (!audioRef.current) return;
          if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
          } else {
            audioRef.current
              .play()
              .then(() => {
                setIsPlaying(true);
              })
              .catch((error) => console.error("Error playing audio:", error));
          }
        }}
        className="background-music-button w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-[#C9A46A]/50 shadow-sm hover:bg-[#FDFBF7] transition-all duration-200 transform active:scale-95 cursor-pointer"
        aria-label="Toggle Background Music"
        title={isPlaying ? "Mute Music" : "Play Music"}
      >
        {isPlaying ? (
          <div className="flex items-center gap-[2px] h-3 px-0.5">
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_300ms] h-[60%]" />
            <span className="w-[2px] bg-[#8B6508] rounded-full animate-[bounce_1s_infinite_200ms] h-[80%]" />
          </div>
        ) : (
          <VolumeX className="w-4 h-4 text-[#8B6508]/60" />
        )}
      </button>
    </div>
  );
};

export default MusicPlayer;
