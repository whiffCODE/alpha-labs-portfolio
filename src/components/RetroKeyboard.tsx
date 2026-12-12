
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import "./RetroKeyboard.css";

type RetroKeyboardProps = {
  onComplete?: () => void;
};

type IntroPhase =
  | "booting"
  | "typing-name"
  | "pausing"
  | "deleting"
  | "typing-handle"
  | "complete";

const firstText = "Subhadip Samanta";
const secondText = "whiffCODE";

const keyboardRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["SHIFT", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
  ["CTRL", "ALT", "SPACE", "ENTER"],
];

function getKeyForCharacter(character: string) {
  if (character === " ") return "SPACE";
  return character.toUpperCase();
}

export default function RetroKeyboard({
  onComplete,
}: RetroKeyboardProps) {
  const [typedText, setTypedText] = useState("");
  const [activeKey, setActiveKey] = useState("");
  const [phase, setPhase] = useState<IntroPhase>("booting");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [audioReady, setAudioReady] = useState(false);

  const audioContext = useRef<AudioContext | null>(null);
  const noiseBuffer = useRef<AudioBuffer | null>(null);
  const soundEnabledRef = useRef(true);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Restore saved sound preference.
  useEffect(() => {
    const savedPreference = localStorage.getItem(
      "alpha-keyboard-sound"
    );

    const enabled = savedPreference !== "off";

    soundEnabledRef.current = enabled;
    setSoundEnabled(enabled);
  }, []);

  // Initialize synthesized keyboard audio.
  const initializeAudio = useCallback(async () => {
    const AudioContextClass =
      window.AudioContext ||
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext.current) {
      audioContext.current = new AudioContextClass();

      const bufferSize = Math.floor(
        audioContext.current.sampleRate * 0.08
      );

      const buffer = audioContext.current.createBuffer(
        1,
        bufferSize,
        audioContext.current.sampleRate
      );

      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      noiseBuffer.current = buffer;
    }

    if (audioContext.current.state !== "running") {
      await audioContext.current.resume();
    }

    setAudioReady(true);
  }, []);

  const enableSound = async () => {
    soundEnabledRef.current = true;
    setSoundEnabled(true);

    localStorage.setItem("alpha-keyboard-sound", "on");

    try {
      await initializeAudio();
    } catch {
      setAudioReady(false);
    }
  };

  const disableSound = () => {
    soundEnabledRef.current = false;
    setSoundEnabled(false);

    localStorage.setItem("alpha-keyboard-sound", "off");
  };

  // Mechanical click + deep keycap sound.
  const playClick = useCallback((isBackspace = false) => {
    const context = audioContext.current;
    const buffer = noiseBuffer.current;

    if (!soundEnabledRef.current || !context || !buffer) return;
    if (context.state !== "running") return;

    const now = context.currentTime;

    const noise = context.createBufferSource();
    noise.buffer = buffer;

    const filter = context.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = isBackspace ? 900 : 1400;

    const noiseGain = context.createGain();

    noiseGain.gain.setValueAtTime(
      isBackspace ? 0.13 : 0.09,
      now
    );

    noiseGain.gain.exponentialRampToValueAtTime(
      0.001,
      now + 0.035
    );

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(context.destination);

    noise.start(now);
    noise.stop(now + 0.04);

    const oscillator = context.createOscillator();
    const thockGain = context.createGain();

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(
      isBackspace ? 125 : 180,
      now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
      65,
      now + 0.045
    );

    thockGain.gain.setValueAtTime(
      isBackspace ? 0.22 : 0.16,
      now
    );

    thockGain.gain.exponentialRampToValueAtTime(
      0.001,
      now + 0.055
    );

    oscillator.connect(thockGain);
    thockGain.connect(context.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.06);
  }, []);

  // Unlock browser audio after the first visitor interaction.
  useEffect(() => {
    const unlockAudio = () => {
      if (!soundEnabledRef.current) return;

      initializeAudio().catch(() => {
        // Audio can remain unavailable in restricted browsers.
      });
    };

    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("keydown", unlockAudio);

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [initializeAudio]);

  // Typing, deletion and username sequence.
  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, duration);
        timers.push(timer);
      });

    const runAnimation = async () => {
      await wait(700);
      if (cancelled) return;

      setPhase("typing-name");

      for (const character of firstText) {
        if (cancelled) return;

        setTypedText((current) => current + character);
        setActiveKey(getKeyForCharacter(character));
        playClick();

        await wait(character === " " ? 250 : 150);
      }

      if (cancelled) return;

      setActiveKey("");
      setPhase("pausing");

      await wait(1100);
      if (cancelled) return;

      setPhase("deleting");

      for (let i = firstText.length; i > 0; i--) {
        if (cancelled) return;

        setTypedText((current) => current.slice(0, -1));
        setActiveKey("⌫");
        playClick(true);

        await wait(85);
      }

      if (cancelled) return;

      setActiveKey("");

      await wait(450);
      if (cancelled) return;

      setPhase("typing-handle");

      for (const character of secondText) {
        if (cancelled) return;

        setTypedText((current) => current + character);
        setActiveKey(getKeyForCharacter(character));
        playClick();

        await wait(180);
      }

      if (cancelled) return;

      setActiveKey("");
      setPhase("complete");

      await wait(550);
      if (cancelled) return;

      onCompleteRef.current?.();
    };

    runAnimation();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [playClick]);

  // Clean up audio when the intro unmounts.
  useEffect(() => {
    return () => {
      audioContext.current?.close();
      audioContext.current = null;
    };
  }, []);

  const statusText = {
    booting: "INITIALIZING SYSTEM...",
    "typing-name": "IDENTIFYING USER...",
    pausing: "IDENTITY CONFIRMED",
    deleting: "REWRITING IDENTITY...",
    "typing-handle": "LOADING DEVELOPER PROFILE...",
    complete: "WELCOME TO MY WORLD.",
  }[phase];

  return (
    <section className={`retro-keyboard-section phase-${phase}`}>
      {/* =====================================
          CRT COMPUTER MONITOR
      ====================================== */}

      <div className="crt-monitor">
        {/* Monitor outer shell */}
        <div className="monitor-shell">
          <div className="monitor-top-edge" />

          <div className="monitor-bezel">
            {/* Screen glass */}
            <div className="crt-glass">
              <div className="crt-screen">
                {/* Screen effects */}
                <div className="crt-scanlines" />
                <div className="crt-screen-glow" />
                <div className="crt-screen-noise" />
                <div className="crt-reflection" />

                {/* Screen header */}
                <div className="crt-header">
                  <div className="crt-brand">
                    <span className="crt-brand-symbol">α</span>
                    <span>ALPHA COMPUTER SYSTEMS</span>
                  </div>

                  <button
                    className={`sound-toggle ${
                      soundEnabled ? "sound-on" : ""
                    }`}
                    onClick={
                      soundEnabled ? disableSound : enableSound
                    }
                    type="button"
                    aria-label={
                      soundEnabled
                        ? "Mute keyboard sound"
                        : "Enable keyboard sound"
                    }
                  >
                    <span className="sound-icon">
                      {soundEnabled ? "◖" : "◗"}
                    </span>
                    {soundEnabled ? "SOUND ON" : "SOUND OFF"}
                  </button>
                </div>

                {/* Main display */}
                <div className="crt-content">
                  <div className="crt-system-label">
                    <span className="crt-live-dot" />
                    ALPHA LABS / SYSTEM BOOT
                  </div>

                  <div
                    className={`crt-output ${
                      phase === "complete" ? "output-complete" : ""
                    }`}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <span className="crt-output-text">
                      {typedText}
                    </span>

                    {phase !== "complete" && (
                      <span className="crt-cursor" aria-hidden="true">
                        ▌
                      </span>
                    )}
                  </div>

                  <div className="crt-status-line">
                    <span>{statusText}</span>
                    <span className="crt-status-code">
                      {phase === "complete" ? "READY" : "RUNNING"}
                    </span>
                  </div>

                  <div className="crt-bottom-line">
                    <span>USER: WHIFFCODE</span>
                    <span>BUILD 2026.01</span>
                  </div>

                  {soundEnabled && !audioReady && (
                    <div className="crt-audio-hint">
                      CLICK OR TAP TO ACTIVATE AUDIO
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Monitor control strip */}
          <div className="monitor-control-strip">
            <div className="monitor-control-left">
              <span className="monitor-power-light" />
              <span>POWER</span>
            </div>

            <div className="monitor-control-center">
              <span className="monitor-control-button" />
              <span className="monitor-control-button" />
              <span className="monitor-control-button" />
            </div>

            <div className="monitor-model">
              ALPHA CRT / 01
            </div>
          </div>
        </div>

        {/* Monitor stand */}
        <div className="monitor-neck" />
        <div className="monitor-base">
          <span>ALPHA LABS</span>
        </div>
      </div>

      {/* =====================================
          MECHANICAL KEYBOARD
      ====================================== */}

      <div className="keyboard-perspective">
        <div className="retro-keyboard">
          <div className="keyboard-top">
            <span className="keyboard-brand">ALPHA</span>
            <span className="keyboard-light" />
            <span className="keyboard-model">
              MECHANICAL SERIES 01
            </span>
          </div>

          <div className="keyboard-keys">
            {keyboardRows.map((row, rowIndex) => (
              <div className="keyboard-row" key={rowIndex}>
                {row.map((key) => (
                  <div
                    key={key}
                    className={[
                      "keyboard-key",
                      key === "SPACE" ? "space-key" : "",
                      key === "⌫" ? "backspace-key" : "",
                      key === "ENTER" ? "enter-key" : "",
                      key === "SHIFT" ? "shift-key" : "",
                      activeKey === key ? "key-active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <span>
                      {key === "SPACE" ? "" : key}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="keyboard-bottom">
            <span>DESIGNED TO CREATE</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="keyboard-caption">
        <span className="caption-line" />
        <p>
          A DEVELOPER IS BOOTING UP
          <span className="caption-star">✳</span>
        </p>
        <span className="caption-line" />
      </div>
    </section>
  );
}
