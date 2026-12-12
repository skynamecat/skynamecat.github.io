export function WindowScene() {
  return (
    <svg className="window-scene" viewBox="0 0 440 440" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".75" stopColor="var(--horizon)" />
        </linearGradient>
        <clipPath id="window"><circle cx="220" cy="220" r="208" /></clipPath>
        <path id="fir" d="M0 0l-8 25 4-2-10 21 8-4-14 25 12-6-17 29 25-7 24 7-16-29 11 6-14-25 9 4L4 23l4 2Z" />
        <path id="star" d="M0-7Q0 0 5 0Q0 0 0 7Q0 0-5 0Q0 0 0-7" />
      </defs>
      <g clipPath="url(#window)">
        <path fill="url(#sky)" d="M0 0H440V440H0Z" />
        <g className="stars" fill="#fff8df">
          <use href="#star" x="105" y="119" /><use href="#star" x="222" y="62" />
          <use href="#star" x="349" y="176" />
          {Array.from({ length: 42 }, (_, i) => (
            <circle key={i} cx={(i * 137) % 420} cy={30 + (i * i * 23) % 168} r={i % 3 * .45 + .6} />
          ))}
        </g>
        <circle className="sun" cx="281" cy="134" r="44" fill="#fff3cb" />
        <path fill="#fff9ed" opacity=".5" d="M0 145l186 16L0 154M440 110l-144 20 144-8M440 157l-235 26 235-15" />
        <path fill="#42697e" opacity=".52" d="M0 185l38-22 54 52 45-16 70 48 88-46 17 6 61-40 67 25v170H0Z" />
        <path fill="#3d6875" d="M0 196l77 44 28-2 66 32 62-23 47 4 60-29 21 3 79-40v190H0Z" />
        <path fill="#244e5e" d="M0 194Q115 298 201 287T440 228V440H0Z" />
        <path fill="#91b5b5" d="M16 289H430V386H14Z" />
        <path fill="#ffedc5" opacity=".82" d="M254 290h52l-40 2 29 2-47 2 51 4-39 2 29 4-18 2 11 3-33 2 17 5-26 2 29 5 15-3-8-4 24-6-10-2 21-7-15-1 12-5-22-4z" />
        <g fill="#153b47">
          <path d="M0 235Q60 298 166 323L0 349M440 248L288 343 440 360" />
          {[12,34,47,58,71,86,96,110,124,315,331,347,356,373,389,410].map((x,i) => (
            <use key={x} href="#fir" transform={`translate(${x} ${323 - Math.abs(220-x)*.26}) scale(${(.35 + (i * 7 % 9) / 10) * Math.abs(220-x)/165}) translate(0 -76)`} />
          ))}
        </g>
        <path fill="#112c36" d="M0 340h440v100H0Z" />
        <path fill="#091d28" d="M0 350h440v6H0Z" />
      </g>
      <g fill="#0a1c25">
        <path d="M136 346Q117 339 132 304L151 261Q128 250 134 226L132 195L157 215Q172 211 189 216L212 198L208 230Q212 249 191 262Q189 278 205 307Q222 341 201 346Z" />
        <path className="tail" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" d="M187 337C223 349 265 325 274 353S235 372 244 399Q250 413 265 405" />
        <path fill="#ffe8b2" opacity=".8" d="M210 202l-2 28q4 19-17 32 1 19 13 43-17-29-16-44 21-14 18-30Z" />
      </g>
    </svg>
  );
}
