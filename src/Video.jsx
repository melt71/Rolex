import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Video1 from "./Video.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function Video() {
  const videoRef = useRef(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: ".video-wrapper",
      start: "top bottom",
      end: "top center",
      scroller: "#main", // locomotive scroller
      onUpdate: (self) => {
        gsap.to(videoRef.current, {
          filter: self.direction === -1 ? "blur(8px)" : "blur(0px)",
          overwrite: true,
          duration: 0.2,
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="video-wrapper">
      <video
        ref={videoRef}
        src={Video1}
        autoPlay
        muted
        loop
        playsInline
        className="Video"
      />
    </div>
  );
}