export const NetworkDiagram = () => {
  return (
    <div className="net-diagram">
      <svg viewBox="0 0 900 480" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dashed connection paths */}
        <path id="path1" d="M450,240 C350,240 280,120 180,100" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path2" d="M450,240 C400,180 350,80 320,60" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path3" d="M450,240 C500,180 550,80 580,60" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path4" d="M450,240 C550,240 650,120 740,100" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path5" d="M450,240 C550,260 680,280 740,320" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path6" d="M450,240 C500,300 550,400 580,420" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path7" d="M450,240 C400,300 350,400 300,420" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />
        <path id="path8" d="M450,240 C350,260 250,300 160,320" stroke="#c0c0c0" strokeWidth="1" strokeDasharray="5 4" fill="none" />

        {/* Animated dots flowing outward */}
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.5s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path1" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path2" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path3" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.8s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path4" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.4s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path5" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path6" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.3s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path7" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.3s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#1FB6FF">
          <animateMotion dur="2.7s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#path8" /></animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="2.7s" repeatCount="indefinite" />
        </circle>

        {/* Return dots flowing inward (staggered) */}
        <circle r="2.5" fill="#1FB6FF" opacity="0.6">
          <animateMotion dur="3s" begin="1.2s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#path1" /></animateMotion>
          <animate attributeName="opacity" values="0;0.6;0.6;0" keyTimes="0;0.1;0.8;1" dur="3s" begin="1.2s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#1FB6FF" opacity="0.6">
          <animateMotion dur="2.8s" begin="0.8s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#path4" /></animateMotion>
          <animate attributeName="opacity" values="0;0.6;0.6;0" keyTimes="0;0.1;0.8;1" dur="2.8s" begin="0.8s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#1FB6FF" opacity="0.6">
          <animateMotion dur="3.2s" begin="1.5s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#path6" /></animateMotion>
          <animate attributeName="opacity" values="0;0.6;0.6;0" keyTimes="0;0.1;0.8;1" dur="3.2s" begin="1.5s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#1FB6FF" opacity="0.6">
          <animateMotion dur="2.6s" begin="1s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#path8" /></animateMotion>
          <animate attributeName="opacity" values="0;0.6;0.6;0" keyTimes="0;0.1;0.8;1" dur="2.6s" begin="1s" repeatCount="indefinite" />
        </circle>

        {/* Center — Uniblock */}
        <rect x="405" y="195" width="90" height="90" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <g transform="translate(425, 210) scale(0.85)">
          <path d="M30 49.323C29.4915 49.323 28.8983 49.2383 28.4746 48.984L1.86441 35.1702C0.677966 34.577 0 33.3905 0 32.204V3.38989C0 1.52545 1.52542 0 3.38983 0C5.25424 0 6.77966 1.52545 6.77966 3.38989V30.1701L30 42.2042L53.2203 30.1701V3.38989C53.2203 1.52545 54.7458 0 56.6102 0C58.4746 0 60 1.52545 60 3.38989V32.204C60 33.4752 59.322 34.6617 58.1356 35.2549L31.5254 48.984C31.1017 49.2383 30.5085 49.323 30 49.323Z" fill="#1FB6FF"/>
          <path d="M17.4176 7.17837L29.5456 0.144367C29.9071 -0.0369372 30.0919 -0.0332455 30.4606 0.144334L42.5871 7.17978C43.1803 7.51877 43.1803 8.36479 42.5871 8.70378L30.4606 15.6531C30.1163 15.8257 29.8847 15.8226 29.5457 15.6531L17.4176 8.70383C16.8244 8.36484 16.8244 7.51736 17.4176 7.17837Z" fill="#1FB6FF"/>
          <path d="M15.5928 24.3654V10.382C15.5928 9.70406 16.3555 9.28032 16.9487 9.61931L29.0674 16.5686C29.3216 16.7381 29.4911 16.9923 29.4911 17.3313V31.3147C29.4911 31.9926 28.7284 32.4164 28.1351 32.0774L16.0165 25.1281C15.7623 24.9586 15.5928 24.6196 15.5928 24.3654Z" fill="#1FB6FF"/>
          <path d="M30.9325 16.5686L43.0512 9.61931C43.6444 9.28032 44.4071 9.70406 44.4071 10.382V24.3654C44.4071 24.7044 44.2376 24.9586 43.9834 25.1281L31.8647 32.0774C31.2715 32.4164 30.5088 31.9926 30.5088 31.3147V17.3313C30.5088 16.9923 30.6783 16.7381 30.9325 16.5686Z" fill="#1FB6FF"/>
        </g>

        {/* Provider boxes */}
        {/* Top-left: Alchemy */}
        <rect x="135" y="55" width="80" height="80" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="175" y="102" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="22" fontWeight="400" fill="#292929">A</text>

        {/* Top-center-left */}
        <rect x="280" y="20" width="70" height="70" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="315" y="63" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="20" fontWeight="400" fill="#292929">M</text>

        {/* Top-center-right */}
        <rect x="545" y="20" width="70" height="70" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="580" y="63" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="20" fontWeight="400" fill="#292929">H</text>

        {/* Top-right: QuickNode */}
        <rect x="700" y="55" width="80" height="80" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="740" y="102" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="22" fontWeight="400" fill="#292929">Q</text>

        {/* Bottom-right: Tatum */}
        <rect x="700" y="280" width="80" height="80" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="740" y="328" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="22" fontWeight="400" fill="#292929">T</text>

        {/* Bottom-center-right */}
        <rect x="545" y="385" width="70" height="70" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="580" y="428" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="20" fontWeight="400" fill="#292929">C</text>

        {/* Bottom-center-left */}
        <rect x="260" y="385" width="70" height="70" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="295" y="428" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="20" fontWeight="400" fill="#292929">I</text>

        {/* Bottom-left */}
        <rect x="115" y="280" width="80" height="80" rx="0" fill="none" stroke="#d1d1d1" strokeWidth="1" strokeDasharray="5 4" />
        <text x="155" y="328" textAnchor="middle" fontFamily="Geist Pixel Square, sans-serif" fontSize="22" fontWeight="400" fill="#292929">B</text>

        {/* Pulse ring around center */}
        <circle cx="450" cy="240" r="55" fill="none" stroke="#1FB6FF" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="55;75;55" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="450" cy="240" r="55" fill="none" stroke="#1FB6FF" strokeWidth="0.5" opacity="0.15">
          <animate attributeName="r" values="55;95;55" dur="3s" begin="0.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.15;0;0.15" dur="3s" begin="0.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};
