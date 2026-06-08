"use client";

import React from 'react';
import { PROGRESS_DATA } from '../lib/constants';

const progressChartPoints = PROGRESS_DATA.map((point, index) => {
  const x = (index / (PROGRESS_DATA.length - 1)) * 100;
  const y = 100 - point.score;

  return { ...point, x, y };
});

const progressLinePath = progressChartPoints
  .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
  .join(' ');

const progressAreaPath = `${progressLinePath} L 100 100 L 0 100 Z`;

export const ProgressChart = () => (
  <div className="h-40 w-full">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="colorUp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
          <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
        </linearGradient>
      </defs>

      <path d={progressAreaPath} fill="url(#colorUp)" />
      <path d={progressLinePath} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {progressChartPoints.map((point) => (
        <g key={point.day}>
          <circle cx={point.x} cy={point.y} r="2.2" fill="#6366f1" />
          <text x={point.x} y="96" textAnchor="middle" className="fill-slate-400 text-[8px] font-bold">
            {point.day}
          </text>
        </g>
      ))}
    </svg>
  </div>
);
