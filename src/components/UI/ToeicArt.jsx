export default function ToeicArt() {
  return (
    <figure
      className="toeic-art"
      aria-label="Minh họa luyện TOEIC Listening và Reading với tai nghe, bài đọc và phiếu trả lời"
    >
      <div className="toeic-art__canvas">
        <svg
          viewBox="0 0 600 460"
          fill="none"
          role="img"
          aria-labelledby="toeic-art-title"
        >
          <title id="toeic-art-title">
            Góc luyện TOEIC: nghe, đọc và chọn đáp án
          </title>
          <defs>
            <linearGradient
              id="toeic-desk"
              x1="40"
              y1="10"
              x2="540"
              y2="450"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#313d64" />
              <stop offset="1" stopColor="#1b233c" />
            </linearGradient>
            <linearGradient
              id="toeic-headphone"
              x1="40"
              y1="80"
              x2="210"
              y2="240"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#a8b8ff" />
              <stop offset="1" stopColor="#6376c4" />
            </linearGradient>
            <filter
              id="toeic-shadow"
              x="-30%"
              y="-30%"
              width="170%"
              height="180%"
            >
              <feDropShadow
                dx="0"
                dy="12"
                stdDeviation="12"
                floodColor="#070d24"
                floodOpacity=".3"
              />
            </filter>
          </defs>
          <rect
            x="20"
            y="20"
            width="560"
            height="420"
            rx="40"
            fill="url(#toeic-desk)"
          />
          <circle cx="495" cy="85" r="115" fill="#a4a2e8" fillOpacity=".08" />
          <circle cx="95" cy="380" r="130" fill="#78b7c2" fillOpacity=".08" />
          <path
            d="M35 345H565M430 25V435"
            stroke="#d0d8fa"
            strokeOpacity=".08"
          />
          <g transform="rotate(9 370 215)" filter="url(#toeic-shadow)">
            <rect
              x="248"
              y="67"
              width="224"
              height="302"
              rx="15"
              fill="#e8e7fa"
            />
            <rect
              x="232"
              y="52"
              width="224"
              height="302"
              rx="15"
              fill="#fffcf5"
            />
            <rect
              x="254"
              y="74"
              width="76"
              height="7"
              rx="3.5"
              fill="#727ab3"
            />
            <rect
              x="254"
              y="92"
              width="152"
              height="13"
              rx="5"
              fill="#263554"
            />
            <rect
              x="254"
              y="119"
              width="174"
              height="4"
              rx="2"
              fill="#d3d9e5"
            />
            <rect
              x="254"
              y="130"
              width="158"
              height="4"
              rx="2"
              fill="#d3d9e5"
            />
            <rect
              x="254"
              y="141"
              width="170"
              height="4"
              rx="2"
              fill="#d3d9e5"
            />
            <rect
              x="254"
              y="152"
              width="113"
              height="4"
              rx="2"
              fill="#d3d9e5"
            />
            <rect x="254" y="179" width="174" height="1" fill="#e2e5ec" />
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(0 ${row * 34})`}>
                <rect
                  x="254"
                  y="202"
                  width="28"
                  height="5"
                  rx="2.5"
                  fill="#b9c1d1"
                />
                {[0, 1, 2, 3].map((col) => (
                  <circle
                    key={col}
                    cx={307 + col * 33}
                    cy="205"
                    r="8"
                    stroke="#aab4c9"
                    strokeWidth="1.5"
                    fill={col === [1, 3, 0, 2][row] ? "#7587c4" : "none"}
                  />
                ))}
              </g>
            ))}
          </g>
          <g transform="rotate(-13 155 170)" filter="url(#toeic-shadow)">
            <path
              d="M70 181V143C70 91 108 62 150 62C192 62 230 91 230 143V181"
              stroke="#111a34"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <path
              d="M70 153V140C70 91 108 62 150 62C192 62 230 91 230 140V153"
              stroke="url(#toeic-headphone)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M99 95Q150 49 202 95"
              stroke="#c5d0ff"
              strokeOpacity=".6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="57"
              y="150"
              width="42"
              height="82"
              rx="21"
              fill="#9aaafa"
            />
            <rect
              x="63"
              y="156"
              width="20"
              height="70"
              rx="10"
              fill="#6679bd"
            />
            <rect
              x="201"
              y="150"
              width="42"
              height="82"
              rx="21"
              fill="#9aaafa"
            />
            <rect
              x="217"
              y="156"
              width="20"
              height="70"
              rx="10"
              fill="#6679bd"
            />
            <path
              d="M222 231C243 275 149 247 164 300"
              stroke="#9aaafa"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
          <g transform="rotate(-7 177 335)" filter="url(#toeic-shadow)">
            <rect
              x="66"
              y="283"
              width="225"
              height="107"
              rx="18"
              fill="#c8e4e4"
            />
            <circle cx="104" cy="336" r="20" fill="#234354" />
            <path d="M100 327L113 336L100 345V327Z" fill="#e2f7ef" />
            <g
              className="toeic-art__wave"
              stroke="#375f6c"
              strokeWidth="5"
              strokeLinecap="round"
            >
              {[14, 26, 38, 20, 44, 30, 16, 36, 22, 12].map((h, i) => (
                <path key={i} d={`M${141 + i * 12} ${336 - h / 2}v${h}`} />
              ))}
            </g>
          </g>
          <g transform="rotate(31 491 300)" filter="url(#toeic-shadow)">
            <rect
              x="482"
              y="186"
              width="18"
              height="175"
              rx="4"
              fill="#efb96b"
            />
            <path d="M482 350H500L491 378L482 350Z" fill="#f5deba" />
            <path d="M487 366L491 378L495 366H487Z" fill="#263554" />
            <path d="M488 196V343" stroke="#ffe4ac" strokeWidth="4" />
            <rect
              x="482"
              y="186"
              width="18"
              height="17"
              rx="4"
              fill="#e89c9c"
            />
          </g>
          <path
            d="M517 142V162M507 152H527M43 260V274M36 267H50"
            stroke="#dfca94"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="336" cy="410" r="4" fill="#c8e4e4" />
          <circle cx="532" cy="386" r="3" fill="#b7a4df" />
        </svg>
        <div className="toeic-art__label toeic-art__label--listening">
          <span>01—04</span>
          <strong>Listening</strong>
          <small>Nghe & nắm ý chính</small>
        </div>
        <div className="toeic-art__label toeic-art__label--reading">
          <span>05—07</span>
          <strong>Reading</strong>
          <small>Đọc & hiểu ngữ cảnh</small>
        </div>
      </div>
      <figcaption>
        TOEIC LISTENING & READING <span>Học từng Part. Vững từng bước.</span>
      </figcaption>
    </figure>
  );
}
