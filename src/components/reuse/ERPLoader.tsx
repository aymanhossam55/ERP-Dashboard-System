const ERPLoader = () => {
    return (
        <div className="absolute flex h-full max-h-screen w-full items-center justify-center">
            <svg
                width="200"
                height="200"
                viewBox="0 0 250 250"
                xmlns="http://www.w3.org/2000/svg"
            >
                <style>{`
        .circle {
          fill: none;
          stroke: #13476D;
          stroke-width: 8;
          stroke-dasharray: 565;
          stroke-dashoffset: 565;
          animation: draw 2s ease-out forwards;
        }

        .rotate {
          transform-origin: 100px 100px;
          animation: rotate 4s linear infinite;
        }

        .text {
          fill: #13476D;
          font-family: 'Segoe UI', sans-serif;
          font-size: 32px;
          font-weight: bold;
          opacity: 1;
          animation: pulse 2s infinite;
        }

        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.85;
          }
        }
      `}</style>

                {/* Spinning circular outline */}
                <circle
                    className="circle rotate"
                    cx="150"
                    cy="150"
                    r="90"
                />

                {/* Bold pulsing text */}
                <text
                    className="text"
                    x="50%"
                    y="115"
                    textAnchor="middle"
                >
                    ERP SYSTEM
                </text>
            </svg>
        </div>
    );
};

export default ERPLoader;
