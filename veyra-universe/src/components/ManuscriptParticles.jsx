import { useEffect, useRef } from "react";

function ManuscriptParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    function resizeCanvas() {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      const oldWidth = canvas.width;
      const oldHeight = canvas.height;

      resizeCanvas();

      if (oldWidth === 0 || oldHeight === 0) return;

      particles.forEach((particle) => {
        particle.x *= canvas.width / oldWidth;
        particle.y *= canvas.height / oldHeight;
      });
    });

  

    const particles = Array.from({ length: 40 }, () => ({
      x:
        Math.random() < 0.5
          ? Math.random() * canvas.width * 0.08
          : canvas.width * (0.92 + Math.random() * 0.08),
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 30 + 12,
      color: "#D4B483",
    }));

      resizeObserver.observe(canvas);

    function drawParticles(fade) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.globalAlpha = particle.opacity * fade;
        ctx.fillStyle = particle.color;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    }
    function updateParticles(deltaTime) {
      particles.forEach((particle) => {
        particle.y -= particle.speed * deltaTime;

        if (particle.y < 0) {
          particle.y = canvas.height;
        }
      });
    }

    let animationId;
    const startTime = performance.now();
    const duration = 4000;
    let lastTime = startTime;

    function animate() {
      const now = performance.now();
      const elapsed = now - startTime;
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      if (elapsed >= duration) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      const remaining = duration - elapsed;
      const fade = Math.min(remaining / 1000, 1);

      updateParticles(deltaTime);
      drawParticles(fade);

      animationId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="manuscript-particles"
      aria-hidden="true"
    />
  );
}

export default ManuscriptParticles;
