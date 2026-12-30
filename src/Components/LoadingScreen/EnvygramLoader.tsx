import "./EnvygramLoader.css";

interface EnvygramLoaderProps {
  /** Full viewport splash screen vs. inline container loader */
  fullScreen?: boolean;
  /** Tagline displayed below the progress bar */
  message?: string;
}

const EnvygramLoader = ({
  fullScreen = true,
  message = "Bringing you closer to the people and things you love...",
}: EnvygramLoaderProps) => {
  return (
    <div
      className={`envygram-loader ${fullScreen ? "envygram-loader--fullscreen" : ""}`}
      role="status"
      aria-live="polite"
    >
      {/* Soft sky-blue ambient glow matching your brand background */}
      <div className="envygram-loader__glow" aria-hidden="true" />

      <div className="envygram-loader__content">
        {/* Clean Bird Emblem (no outer circle) */}
        <svg
          className="envygram-loader__bird"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="envygramBrandGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fca311" />
              <stop offset="50%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#f35208" />
            </linearGradient>
          </defs>
          <path
            fill="url(#envygramBrandGradient)"
            d="M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z"
          />
        </svg>

        {/* Gradient Wordmark */}
        <h1 className="envygram-loader__title">Envygram</h1>

        {/* Single Loading State: Indeterminate Gradient Progress Bar */}
        <div className="envygram-loader__track">
          <div className="envygram-loader__bar" />
        </div>

        {/* Tagline */}
        {message && <p className="envygram-loader__tagline">{message}</p>}
      </div>
    </div>
  );
};

export default EnvygramLoader;
