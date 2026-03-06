let audio: HTMLAudioElement | null = null;

export function playResultSound(predictedClass: string) {
  const isCat = predictedClass.toLowerCase().includes("cat");
  const src = isCat ? "/sounds/cat.mp3" : "/sounds/dog.mp3";

  if (!audio) audio = new Audio();

  audio.pause();
  audio.currentTime = 0;

  audio.src = src;
  audio.volume = 1;

  audio.play().catch((err) => console.log("Audio failed:", err));
}