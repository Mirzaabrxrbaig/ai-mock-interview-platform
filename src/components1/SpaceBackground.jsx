import { useEffect, useRef } from "react";

function SpaceBackground() {

  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const centerX = width / 2;
    const centerY = height / 2;

    const stars = [];

    const STAR_COUNT = 1400;

    for (let i = 0; i < STAR_COUNT; i++) {

      const angle =
        Math.random() * Math.PI * 2;

      const tunnelRadius =
        Math.random() * 400 + 80;

      stars.push({

        angle,

        tunnelRadius,

        z: Math.random() * width,

      });
    }

    function animate() {

      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, width, height);

      for (let star of stars) {

        star.z -= 8;

        if (star.z <= 1) {

          star.z = width;

          star.angle =
            Math.random() * Math.PI * 2;

          star.tunnelRadius =
            Math.random() * 400 + 80;
        }

        // tunnel effect

        const x3d =
          Math.cos(star.angle) *
          star.tunnelRadius;

        const y3d =
          Math.sin(star.angle) *
          star.tunnelRadius;

        const scale =
          width / star.z;

        const x2d =
          x3d * scale + centerX;

        const y2d =
          y3d * scale + centerY;

        const opacity =
          1 - star.z / width;

        // clean small stars

        const starSize =
          Math.max(scale * 0.6, 1);

        ctx.beginPath();

        ctx.fillStyle =
          `rgba(180,120,255,${opacity})`;

        ctx.arc(
          x2d,
          y2d,
          starSize,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // subtle trail

        ctx.beginPath();

        ctx.strokeStyle =
          `rgba(180,120,255,${opacity})`;

        ctx.lineWidth = starSize;

        ctx.moveTo(x2d, y2d);

        ctx.lineTo(
          x2d - x3d * 0.008,
          y2d - y3d * 0.008
        );

        ctx.stroke();
      }

      requestAnimationFrame(animate);
    }

    animate();

    const resize = () => {

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", resize);

    return () =>
      window.removeEventListener(
        "resize",
        resize
      );

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-10]"
    />
  );
}

export default SpaceBackground;