import { useEffect, useRef } from "react";

function MemoryHeading({ sequence, title }) {
  const canvasRef = useRef(null);
  const headingRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;

    const heading = headingRef.current;

    if (!canvas || !heading) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const textCanvas = document.createElement("canvas");
    const textCtx = textCanvas.getContext("2d");

    if (!textCtx) return;

    textCanvas.width = canvas.width;
    textCanvas.height = canvas.height;
    const headingStyle = window.getComputedStyle(heading);

    textCtx.font = `${headingStyle.fontWeight} ${headingStyle.fontSize} ${headingStyle.fontFamily}`;
    textCtx.textAlign = "center";
    textCtx.textBaseline = "middle";
    textCtx.fillStyle = "#FFFFFF";

    const headingRect = heading.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();

    const textX = headingRect.left - canvasRect.left + headingRect.width / 2;

    const textY = headingRect.top - canvasRect.top + headingRect.height / 2;

    const words = title.split(" ");
    const lines = [];
    let currentLine = "";

    words.forEach((word) => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;

      if (
        textCtx.measureText(testLine).width > headingRect.width &&
        currentLine
      ) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }
    const lineHeight = headingRect.height / lines.length;

    const startY = textY - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, index) => {
      textCtx.fillText(line, textX, startY + index * lineHeight);
    });

    const imageData = textCtx.getImageData(
      0,
      0,
      textCanvas.width,
      textCanvas.height,
    );

    const textPoints = [];

    for (let y = 0; y < textCanvas.height; y += 2) {
      for (let x = 0; x < textCanvas.width; x += 2) {
        const index = (y * textCanvas.width + x) * 4;

        if (imageData.data[index + 3] > 128) {
          textPoints.push({ x, y });
        }
      }
    }

    if (textPoints.length === 0) return;

    const fragments = Array.from({ length: textPoints.length }, (_, index) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      opacity: Math.random(),
      velocityX: (Math.random() - 0.5) * 2,
      velocityY: (Math.random() - 0.5) * 2,
      targetX: textPoints[index].x,
      targetY: textPoints[index].y,
      color: Math.random() > 0.5 ? "#D4B483" : "#B8A5E3",
    }));

    function drawFragments() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      fragments.forEach((fragment) => {
        ctx.globalAlpha = fragment.opacity;
        ctx.fillStyle = fragment.color;

        ctx.fillRect(fragment.x, fragment.y, fragment.size, fragment.size);
      });

      ctx.globalAlpha = 1;
    }
    let animationId;
    const startTime = performance.now();

    heading.style.opacity = "0";

    function animate() {
      fragments.forEach((fragment) => {
        fragment.x += (fragment.targetX - fragment.x) * 0.03;
        fragment.y += (fragment.targetY - fragment.y) * 0.03;
      });
      const elapsed = performance.now() - startTime;

      if (elapsed > 1500) {
        const progress = Math.min((elapsed - 1500) / 1000, 1);

        heading.style.opacity = String(progress);
        canvas.style.opacity = String(1 - progress);
      }
      drawFragments();

      if (elapsed < 2500) {
        animationId = requestAnimationFrame(animate);
      }
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      heading.style.opacity = "";
      canvas.style.opacity = "";
    };
  }, [title]);

  return (
    <div className="memory-heading">
      <canvas ref={canvasRef} className="memory-fragments" aria-hidden="true" />

      <div className="memory-content">
        <span className="eyebrow">MEMORY SEQUENCE {sequence}</span>

        <h2 ref={headingRef}>{title}</h2>
      </div>
    </div>
  );
}

export default MemoryHeading;
