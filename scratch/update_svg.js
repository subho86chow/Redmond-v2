const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '..', 'public', 'svg-animated.svg');
const outputPath = path.join(__dirname, '..', 'src', 'components', 'ScrollStroke.tsx');

const rawSvg = fs.readFileSync(svgPath, 'utf8');

// 1. Extract defs block
const defsMatch = rawSvg.match(/<defs>([\s\S]*?)<\/defs>/);
if (!defsMatch) {
  console.error("Could not find <defs> in SVG file.");
  process.exit(1);
}
let defsContent = defsMatch[1];

// 2. Extract path 1
const path1Match = rawSvg.match(/<path d="M 490\.565[\s\S]*?\/>/);
if (!path1Match) {
  console.error("Could not find path 1 (M 490.565) in SVG file.");
  process.exit(1);
}
let path1Raw = path1Match[0];

// 3. Extract path 2
const path2Match = rawSvg.match(/<path d="M 266\.733[\s\S]*?\/>/);
if (!path2Match) {
  console.error("Could not find path 2 (M 266.733) in SVG file.");
  process.exit(1);
}
let path2Raw = path2Match[0];

// 4. Extract IV bag group (group starts after path 2)
const groupStartIndex = rawSvg.indexOf('<g transform="matrix(1, 0, 0, 1, 23.809');
if (groupStartIndex === -1) {
  console.error("Could not find IV bag group in SVG file.");
  process.exit(1);
}
// Find the closing svg tag index
const closingSvgIndex = rawSvg.lastIndexOf('</svg>');
if (closingSvgIndex === -1) {
  console.error("Could not find </svg> in SVG file.");
  process.exit(1);
}
let groupContent = rawSvg.substring(groupStartIndex, closingSvgIndex).trim();

// Function to convert attributes to React JSX syntax
function makeReactCompatible(str) {
  return str
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/clip-path=/g, 'clipPath=')
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/paint-order=/g, 'paintOrder=')
    .replace(/color-interpolation-filters=/g, 'colorInterpolationFilters=')
    .replace(/class=/g, 'className=')
    // convert style="..." to style={{...}}
    .replace(/style="([^"]*)"/g, (match, styleStr) => {
      const styleObj = {};
      styleStr.split(';').forEach(pair => {
        const parts = pair.split(':');
        if (parts.length === 2) {
          const key = parts[0].trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
          let val = parts[1].trim();
          // parse number value if possible
          if (/^\d+(\.\d+)?(px)?$/.test(val)) {
            val = parseFloat(val);
          } else {
            val = `"${val}"`;
          }
          styleObj[key] = val;
        }
      });
      const styleProps = Object.entries(styleObj)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ');
      return `style={{${styleProps}}}`;
    });
}

// Convert extracted parts to React TSX compatibility
defsContent = makeReactCompatible(defsContent);
path1Raw = makeReactCompatible(path1Raw);
path2Raw = makeReactCompatible(path2Raw);
groupContent = makeReactCompatible(groupContent);

// Add className, mask and formatting to fluid paths
// Let's replace the ending '/>' with ' mask="url(#scroll-mask)" className="svg-fluid-path" />'
path1Raw = path1Raw.replace(/\/>$/, ' mask="url(#scroll-mask)" className="svg-fluid-path" />');
path2Raw = path2Raw.replace(/\/>$/, ' mask="url(#scroll-mask)" className="svg-fluid-path" />');

// Wrap groupContent in upper-part group
const wrappedGroup = `
      <g className="svg-upper-part">
        ${groupContent}
      </g>
`;

// Construct final ScrollStroke.tsx
const scrollStrokeTSX = `"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function ScrollStroke() {
  const { scrollY } = useScroll();

  const [dimensions, setDimensions] = useState({
    scale: 1,
    documentHeight: 0,
    windowHeight: 0,
    yStart: 0,
    scrollLimit: 1000,
  });

  useEffect(() => {
    const updateDimensions = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      
      const scale = w / 891.89; // base SVG viewBox width
      const yStart = w < 640 ? 0.3 * h : 0; // match 30vh offset on mobile
      const svgScreenHeight = 4174.25 * scale;
      const maxScroll = docHeight - h;
      const scrollLimit = Math.min(maxScroll, yStart + svgScreenHeight);

      setDimensions({
        scale,
        documentHeight: docHeight,
        windowHeight: h,
        yStart,
        scrollLimit: scrollLimit > yStart ? scrollLimit : yStart + 1,
      });
    };

    updateDimensions();
    
    window.addEventListener("resize", updateDimensions);
    window.addEventListener("scroll", updateDimensions);
    
    const timer1 = setTimeout(updateDimensions, 500);
    const timer2 = setTimeout(updateDimensions, 2000);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      window.removeEventListener("scroll", updateDimensions);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Reveal the flawless ribbon path vertically from top to bottom
  const maskHeight = useTransform(scrollY, (y) => {
    const { yStart, scrollLimit } = dimensions;
    if (y <= yStart) return 0;
    if (y >= scrollLimit) return 4174.25;
    const progress = (y - yStart) / (scrollLimit - yStart);
    return progress * 4174.25;
  });

  return (
    <svg
      viewBox="-237.0718 -2084.4269 891.8898 4174.2469"
      fill="none"
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none mt-[30vh] sm:mt-0"
      preserveAspectRatio="xMidYMin meet"
    >
      <style>
        {\`
          .svg-upper-part {
            transform-origin: 275px -1805px;
            transform: scale(0.42);
            transition: transform 0.3s ease;
          }
          .svg-fluid-path {
            opacity: 0.65;
            transition: opacity 0.3s ease;
          }
          @media (min-width: 768px) {
            .svg-upper-part {
              transform: scale(0.65);
            }
            .svg-fluid-path {
              opacity: 1;
            }
          }
        \`}
      </style>

      <defs>
        ${defsContent}
        <mask id="scroll-mask">
          <motion.rect
            x="-500"
            y="-2084.4"
            width="2000"
            height={maskHeight}
            fill="white"
          />
        </mask>
      </defs>

      ${path1Raw}
      ${path2Raw}
      ${wrappedGroup}

    </svg>
  );
}
`;

fs.writeFileSync(outputPath, scrollStrokeTSX, 'utf8');
console.log("Successfully generated ScrollStroke.tsx from raw SVG file!");
