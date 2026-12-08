import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const audioPlayer = createAudioPlayer(null, { updateInterval: 250 });
let statusSubscription;

export async function configureAudioPlayback(onStatus, onFinished) {
  await setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: false,
    interruptionMode: 'doNotMix',
    shouldRouteThroughEarpiece: false,
  });
  statusSubscription?.remove();
  statusSubscription = audioPlayer.addListener('playbackStatusUpdate', (status) => {
    onStatus?.({
      position: Math.floor(status.currentTime || 0),
      isPlaying: Boolean(status.playing),
      duration: Math.floor(status.duration || 0),
      error: status.error || null,
    });
    if (status.didJustFinish) onFinished?.();
  });
}

export async function playPreview(song) {
  if (!song?.previewUrl) {
    throw new Error('A playable preview is not available for this track.');
  }
  audioPlayer.replace(song.previewUrl);
  audioPlayer.play();
}

export function pausePreview() {
  audioPlayer.pause();
}

export function resumePreview() {
  audioPlayer.play();
}

export function seekPreview(seconds) {
  audioPlayer.seekTo(Math.max(0, seconds));
}

export function setPreviewVolume(volume) {
  audioPlayer.volume = Math.min(1, Math.max(0, volume));
}

export function stopPreview() {
  audioPlayer.pause();
  audioPlayer.seekTo(0);
}
