import { useCallback, useEffect, useRef, useState } from "react";

const HiddenInvite = () => {
  const canvasRef = useRef(null);
  const isScratchingRef = useRef(false);
  const strokesRef = useRef(0);
  const lastPointRef = useRef(null);
  const widthRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const paintCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    widthRef.current = rect.width;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#d6b77e");
    gradient.addColorStop(0.48, "#f0dfbd");
    gradient.addColorStop(1, "#bd8d43");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.globalAlpha = 0.18;
    for (let x = -rect.height; x < rect.width; x += 12) {
      ctx.strokeStyle = x % 24 === 0 ? "#fff8e8" : "#76501f";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, rect.height);
      ctx.lineTo(x + rect.height, 0);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#66441e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 10px Cinzel, serif";
    ctx.fillText("RUB TO REVEAL", rect.width / 2, rect.height / 2 - 7);
    ctx.font = 'italic 15px "Cormorant Garamond", serif';
    ctx.fillText("a note from our hearts", rect.width / 2, rect.height / 2 + 14);
  }, []);

  useEffect(() => {
    paintCover();
    const handleResize = () => {
      const width = canvasRef.current?.getBoundingClientRect().width ?? 0;
      if (Math.abs(width - widthRef.current) > 1) paintCover();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [paintCover]);

  const scratch = (event) => {
    if (!isScratchingRef.current || isRevealed) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 58;
    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    lastPointRef.current = { x, y };
    strokesRef.current += 1;
    if (strokesRef.current > 30) setIsRevealed(true);
  };

  return (
    <section className="hidden-invite" id="invitation-note">
      <div className="hidden-invite__content">
        <p className="hidden-invite__eyebrow">A little note for you</p>
        <h2>From Our Hearts</h2>
        <div className="hidden-invite__reveal">
          <div className="hidden-invite__message">
            <span>Dear Family &amp; Friends</span>
            <p>
              Our celebration would not be complete without you. Your presence
              means more to us than words can say, and we would be truly honoured
              to share the beginning of our forever with you.
            </p>
            <strong>With love, Vignesh &amp; Jananipriya</strong>
          </div>
          <canvas
            ref={canvasRef}
            className={`hidden-invite__canvas${isRevealed ? " is-revealed" : ""}`}
            aria-label="Rub to reveal our invitation message"
            onPointerDown={(event) => {
              event.preventDefault();
              isScratchingRef.current = true;
              lastPointRef.current = null;
              event.currentTarget.setPointerCapture(event.pointerId);
              scratch(event);
            }}
            onPointerMove={scratch}
            onPointerUp={() => {
              isScratchingRef.current = false;
              lastPointRef.current = null;
            }}
            onPointerCancel={() => {
              isScratchingRef.current = false;
              lastPointRef.current = null;
            }}
          />
        </div>
        <p className="hidden-invite__hint">
          {isRevealed
            ? "We cannot wait to celebrate with you"
            : "Gently rub the golden surface"}
        </p>
      </div>
    </section>
  );
};

export default HiddenInvite;
