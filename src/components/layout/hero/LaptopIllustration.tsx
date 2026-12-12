
import { motion } from "framer-motion";

const LaptopIllustration = () => {
  return (
    <motion.svg
      viewBox="0 0 720 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Laptop moderno com a identidade CodeSolution Tech"
      className="
        relative z-10
        h-auto w-full
        max-w-[700px]
        overflow-visible
        drop-shadow-[0_25px_35px_rgba(0,90,255,0.20)]
      "
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <defs>
        {/* SCREEN FRAME */}
        <linearGradient
          id="screen-frame"
          x1="120"
          y1="40"
          x2="600"
          y2="310"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#526B8B" />
          <stop offset="0.45" stopColor="#111D30" />
          <stop offset="1" stopColor="#344E6E" />
        </linearGradient>

        {/* DISPLAY */}
        <linearGradient
          id="screen-display"
          x1="300"
          y1="55"
          x2="370"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#08172E" />
          <stop offset="1" stopColor="#020918" />
        </linearGradient>

        {/* METAL BODY */}
        <linearGradient
          id="metal-body"
          x1="100"
          y1="310"
          x2="580"
          y2="420"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#728AA6" />
          <stop offset="0.22" stopColor="#E3EFFB" />
          <stop offset="0.48" stopColor="#A9BED5" />
          <stop offset="0.75" stopColor="#F0F6FD" />
          <stop offset="1" stopColor="#829BB8" />
        </linearGradient>

        {/* KEYBOARD */}
        <linearGradient
          id="keyboard-surface"
          x1="300"
          y1="310"
          x2="350"
          y2="390"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#223953" />
          <stop offset="1" stopColor="#607994" />
        </linearGradient>

        {/* BLUE BRAND */}
        <linearGradient
          id="brand-gradient"
          x1="330"
          y1="130"
          x2="395"
          y2="205"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00C8FF" />
          <stop offset="1" stopColor="#087BFA" />
        </linearGradient>

        {/* REFLECTION */}
        <linearGradient
          id="screen-reflection"
          x1="170"
          y1="60"
          x2="390"
          y2="270"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* GLOW */}
        <radialGradient
          id="laptop-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(360 407) rotate(90) scale(45 300)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#087BFA" stopOpacity="0.48" />
          <stop offset="1" stopColor="#087BFA" stopOpacity="0" />
        </radialGradient>

        {/* SCREEN CLIP */}
        <clipPath id="display-clip">
          <path d="
            M163 58
            L554 58
            L584 287
            L122 303
            Z
          "/>
        </clipPath>

        {/* KEYBOARD CLIP */}
        <clipPath id="keyboard-clip">
          <path d="
            M129 326
            L582 311
            L650 339
            L612 371
            L65 397
            L44 397
            Z
          "/>
        </clipPath>
      </defs>

      {/* =================================
          SOFT GROUND SHADOW
      ================================= */}

      <ellipse
        cx="360"
        cy="407"
        rx="295"
        ry="35"
        fill="url(#laptop-glow)"
      />

      <ellipse
        cx="360"
        cy="411"
        rx="240"
        ry="9"
        fill="#087BFA"
        opacity="0.10"
      />

      {/* =================================
          SCREEN OUTER FRAME
      ================================= */}

      <path
        d="
          M151 49
          Q151 39 163 38
          L557 38
          Q570 38 572 51
          L602 293
          Q603 305 590 306
          L116 322
          Q102 322 104 308
          L137 61
          Q139 51 151 49
          Z
        "
        fill="#050A14"
        stroke="url(#screen-frame)"
        strokeWidth="3"
      />

      {/* DISPLAY GLASS */}
      <path
        d="
          M163 58
          L554 58
          L584 287
          L122 303
          Z
        "
        fill="url(#screen-display)"
        stroke="#263D5D"
        strokeWidth="1"
      />

      {/* =================================
          SCREEN CONTENT
      ================================= */}

      <g clipPath="url(#display-clip)">

        {/* Ambient blue lighting */}
        <circle
          cx="360"
          cy="175"
          r="140"
          fill="#087BFA"
          opacity="0.045"
        />

        {/* Glass reflection */}
        <path
          d="
            M163 58
            L290 58
            L150 300
            L122 303
            Z
          "
          fill="url(#screen-reflection)"
        />

        {/* BRAND SYMBOL */}
        <g transform="translate(0 -5)">
          <path
            d="
              M380 130
              H353
              L330 153
              V180
              L353 203
              H380
              L400 183
              H365
              L354 172
              V160
              L365 149
              H400
              Z
            "
            fill="url(#brand-gradient)"
          />

          <path
            d="M355 160H389L378 171H355V160Z"
            fill="#061329"
          />
        </g>

        {/* BRAND NAME */}
        <text
          x="360"
          y="220"
          textAnchor="middle"
          fontSize="23"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="Arial, sans-serif"
        >
          <tspan fill="#F5F8FF">
            CodeSolution
          </tspan>

          <tspan fill="#087BFA">
            {" "}Tech
          </tspan>
        </text>

        {/* SLOGAN */}
        <text
          x="360"
          y="243"
          textAnchor="middle"
          fill="#A9B8D0"
          fontSize="10"
          letterSpacing="1"
          fontFamily="Arial, sans-serif"
        >
          BUILD. INNOVATE. GROW.
        </text>

      </g>

      {/* CAMERA */}
      <circle
        cx="360"
        cy="47"
        r="2.2"
        fill="#020814"
        stroke="#617A99"
        strokeWidth="0.7"
      />

      <circle
        cx="360"
        cy="47"
        r="0.8"
        fill="#00C8FF"
      />

      {/* =================================
          HINGE
      ================================= */}

      <path
        d="M116 322L590 306"
        stroke="#607D9D"
        strokeWidth="3"
      />

      <path
        d="M130 325L578 310"
        stroke="#CFDFF0"
        strokeWidth="1"
        opacity="0.8"
      />

      {/* =================================
          LAPTOP BASE
      ================================= */}

      <path
        d="
          M116 322
          L590 306
          L681 340
          Q695 345 681 356
          L624 390
          Q615 395 598 396
          L30 420
          Q12 420 20 406
          L105 331
          Q110 325 116 322
          Z
        "
        fill="url(#metal-body)"
        stroke="#AFC9E5"
        strokeWidth="1.5"
      />

      {/* =================================
          KEYBOARD SURFACE
      ================================= */}

      <path
        d="
          M129 326
          L582 311
          L650 339
          L612 371
          L65 397
          L44 397
          Z
        "
        fill="url(#keyboard-surface)"
        stroke="#829DBB"
        strokeWidth="0.9"
      />

      {/* =================================
          KEYBOARD KEYS
      ================================= */}

      <g
        clipPath="url(#keyboard-clip)"
        fill="#AFC7E1"
        fillOpacity="0.12"
        stroke="#DDEAFF"
        strokeOpacity="0.22"
        strokeWidth="0.6"
      >

        {/* First row */}
        <path d="
          M164 330L190 329L182 337L157 338Z
          M197 329L224 328L217 336L190 337Z
          M230 328L257 327L250 335L223 336Z
          M263 327L290 326L283 334L256 335Z
          M296 326L323 325L316 333L289 334Z
          M329 325L356 324L349 332L322 333Z
          M362 324L389 323L382 331L355 332Z
          M395 323L422 322L415 330L388 331Z
          M428 322L455 321L448 329L421 330Z
          M461 321L488 320L481 328L454 329Z
          M494 320L521 319L514 327L487 328Z
          M527 319L554 318L547 326L520 327Z
        "/>

        {/* Second row */}
        <path d="
          M143 341L171 340L162 349L133 350Z
          M179 340L208 339L199 348L170 349Z
          M215 339L244 338L235 347L206 348Z
          M251 338L280 337L271 346L242 347Z
          M287 337L316 336L307 345L278 346Z
          M323 336L352 335L343 344L314 345Z
          M359 335L388 334L379 343L350 344Z
          M395 334L424 333L415 342L386 343Z
          M431 333L460 332L451 341L422 342Z
          M467 332L496 331L487 340L458 341Z
          M503 331L532 330L523 339L494 340Z
          M539 330L568 329L559 338L530 339Z
        "/>

        {/* Third row */}
        <path d="
          M121 354L151 353L140 363L110 364Z
          M161 353L192 352L181 362L150 363Z
          M201 352L232 351L221 361L190 362Z
          M241 351L272 350L261 360L230 361Z
          M281 350L312 349L301 359L270 360Z
          M321 349L352 348L341 358L310 359Z
          M361 348L392 347L381 357L350 358Z
          M401 347L432 346L421 356L390 357Z
          M441 346L472 345L461 355L430 356Z
          M481 345L512 344L501 354L470 355Z
          M521 344L552 343L541 353L510 354Z
          M561 343L592 342L581 352L550 353Z
        "/>

        {/* Space row */}
        <path d="
          M255 365L463 355L480 361L272 373Z
        "/>

      </g>

      {/* =================================
          TRACKPAD
      ================================= */}

      <path
        d="
          M292 365
          L418 359
          L450 367
          L318 375
          Z
        "
        fill="#C3D7EB"
        fillOpacity="0.24"
        stroke="#E4F1FF"
        strokeOpacity="0.5"
        strokeWidth="1"
      />

      {/* =================================
          SIDE DETAILS
      ================================= */}

      {/* Left USB port */}
      <path
        d="M94 365L105 364"
        stroke="#536B87"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Right side port */}
      <path
        d="M655 350L663 347"
        stroke="#607D9D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* =================================
          FRONT METAL EDGE
      ================================= */}

      <path
        d="
          M30 420
          L598 396
          Q615 395 624 390
        "
        stroke="#F4F9FF"
        strokeWidth="1.5"
        opacity="0.8"
      />

      {/* Front reflection */}
      <path
        d="M55 414L591 391"
        stroke="#087BFA"
        strokeWidth="1"
        opacity="0.5"
      />

    </motion.svg>
  );
};

export default LaptopIllustration;
