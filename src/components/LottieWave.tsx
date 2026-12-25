import { useEffect, useRef } from "react";
import lottieLight from "lottie-web/build/player/lottie_light";

type Props = { playing: boolean };

type Anim = { play: () => void; stop: () => void; goToAndStop: (frame: number, isFrame: boolean) => void; destroy: () => void; addEventListener: (event: string, cb: () => void) => void };

export default function LottieWave({ playing }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<Anim | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!boxRef.current || animRef.current) return;
    animRef.current = lottieLight.loadAnimation({
      container: boxRef.current,
      renderer: "svg",
      loop: true,
      autoplay: false,
      path: "/animations/spotify-sound-wave.json",
    }) as unknown as Anim;
    animRef.current.addEventListener("DOMLoaded", () => {
      readyRef.current = true;
      if (playing) animRef.current?.play();
      else animRef.current?.goToAndStop(0, true);
    });
    return () => {
      animRef.current?.destroy();
      animRef.current = null;
      readyRef.current = false;
    };
  }, []);

  useEffect(() => {
    const anim = animRef.current;
    if (!anim || !readyRef.current) return;
    if (playing) anim.play();
    else anim.goToAndStop(0, true);
  }, [playing]);

  return <div className="np-lottie" ref={boxRef} />;
}
