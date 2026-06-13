/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Activity, Award, BarChart3, Star, Clock } from 'lucide-react';

export default function Dashboard() {
  const [activeProperty, setActiveProperty] = useState(0);
  const [activeMetricId, setActiveMetricId] = useState('occupancy');
  const [systemTime, setSystemTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const properties = [
    {
      name: "L'Horizon Alpine",
      metrics: [
        { id: 'occupancy',    label: 'Occupancy Rate',      value: '92.4%',  change: '+4.2% YoY',   icon: Activity,  sparkline: [75, 80, 78, 85, 88, 92.4] },
        { id: 'satisfaction', label: 'Guest Satisfaction',  value: '4.96/5', change: 'Excellent',   icon: Star,      sparkline: [4.9, 4.92, 4.95, 4.93, 4.96, 4.96] },
        { id: 'revenue',      label: 'RevPAR Growth',       value: '+28%',   change: 'Premium Tier', icon: TrendingUp, sparkline: [18, 22, 20, 25, 26, 28] },
        { id: 'conversion',   label: 'Booking Conversion',  value: '4.8%',   change: '+1.2% in App', icon: BarChart3, sparkline: [3.2, 3.8, 4.0, 4.2, 4.5, 4.8] },
      ],
    },
    {
      name: "L'Horizon Amalfi",
      metrics: [
        { id: 'occupancy',    label: 'Occupancy Rate',      value: '88.5%',  change: '+6.1% YoY',   icon: Activity,  sparkline: [72, 75, 79, 82, 85, 88.5] },
        { id: 'satisfaction', label: 'Guest Satisfaction',  value: '4.98/5', change: 'Top 1%',      icon: Star,      sparkline: [4.88, 4.9, 4.91, 4.94, 4.96, 4.98] },
        { id: 'revenue',      label: 'RevPAR Growth',       value: '+32%',   change: 'Record High', icon: TrendingUp, sparkline: [15, 21, 24, 27, 30, 32] },
        { id: 'conversion',   label: 'Booking Conversion',  value: '6.2%',   change: '+2.4% Direct', icon: BarChart3, sparkline: [4.1, 4.5, 5.0, 5.2, 5.8, 6.2] },
      ],
    },
    {
      name: "L'Horizon Kyoto",
      metrics: [
        { id: 'occupancy',    label: 'Occupancy Rate',      value: '94.6%',  change: '+5.3% YoY',   icon: Activity,  sparkline: [82, 84, 88, 90, 93, 94.6] },
        { id: 'satisfaction', label: 'Guest Satisfaction',  value: '4.97/5', change: 'Perfect',     icon: Star,      sparkline: [4.92, 4.93, 4.95, 4.97, 4.96, 4.97] },
        { id: 'revenue',      label: 'RevPAR Growth',       value: '+34%',   change: 'Eco-Lead',    icon: TrendingUp, sparkline: [20, 24, 28, 30, 32, 34] },
        { id: 'conversion',   label: 'Booking Conversion',  value: '5.9%',   change: '+1.9% Custom', icon: BarChart3, sparkline: [3.8, 4.2, 4.5, 4.8, 5.3, 5.9] },
      ],
    }
  ];

  const currentProperty = properties[activeProperty];
  const selectedMetric = currentProperty.metrics.find(m => m.id === activeMetricId) || currentProperty.metrics[0];

  return (
    <div
      id="hospitality-dashboard"
      className="royal-glass rounded-2xl p-5 shadow-[0_16px_60px_rgba(61,36,21,0.14)] relative overflow-hidden flex flex-col justify-between w-full h-full text-[#3d2415]"
    >
      {/* Warm ambient glows */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.12) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#b8902a] opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#b8902a]"></span>
            </span>
            <span className="font-cinzel text-[8px] tracking-[0.18em] text-[rgba(61,36,21,0.45)]">PERFORMANCE TELEMETRY</span>
          </div>
          <div className="flex items-center space-x-1.5 font-mono text-[9px] text-[#b8902a] font-bold bg-[rgba(184,144,42,0.10)] py-1 px-2.5 rounded border border-[rgba(184,144,42,0.25)]">
            <Clock size={11} />
            <span>{systemTime || '14:24:00'} UTC</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-[rgba(184,144,42,0.15)] pb-3">
          <h4 className="font-playfair text-base tracking-wide text-[#3d2415] font-medium">Performance Index</h4>
          <div className="flex space-x-1 bg-[rgba(184,144,42,0.06)] p-1 rounded-lg border border-[rgba(184,144,42,0.15)]">
            {properties.map((prop, idx) => (
              <button
                key={prop.name}
                onClick={() => setActiveProperty(idx)}
                className={`font-cinzel text-[8px] tracking-[0.12em] uppercase py-1 px-3 rounded transition-all duration-300 cursor-pointer ${
                  activeProperty === idx
                    ? 'bg-[rgba(184,144,42,0.15)] text-[#b8902a] border border-[rgba(184,144,42,0.30)]'
                    : 'text-[rgba(61,36,21,0.35)] hover:text-[rgba(61,36,21,0.65)]'
                }`}
              >
                {prop.name.split(' ').pop()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 mb-5 bg-[rgba(184,144,42,0.04)] rounded-xl p-2 border border-[rgba(184,144,42,0.10)]">
        {currentProperty.metrics.map((metric) => {
          const MIcon = metric.icon;
          const isSelected = activeMetricId === metric.id;
          return (
            <div
              key={metric.id}
              onClick={() => setActiveMetricId(metric.id)}
              className={`p-3 rounded-lg border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[rgba(184,144,42,0.10)] border-[rgba(184,144,42,0.40)] shadow-[0_0_16px_rgba(184,144,42,0.10)]'
                  : 'bg-transparent border-transparent hover:bg-[rgba(184,144,42,0.05)] hover:border-[rgba(184,144,42,0.15)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`p-1.5 rounded-md ${isSelected ? 'bg-[rgba(184,144,42,0.15)] text-[#b8902a]' : 'bg-[rgba(61,36,21,0.06)] text-[rgba(61,36,21,0.40)]'}`}>
                  <MIcon size={14} />
                </span>
                <span className={`font-mono text-[9px] tracking-wider font-semibold ${isSelected ? 'text-[#b8902a]' : 'text-[#5c8a4a]'}`}>
                  {metric.change}
                </span>
              </div>
              <div className="mt-2.5">
                <p className="text-[9px] uppercase font-cinzel tracking-[0.12em] text-[rgba(61,36,21,0.35)]">{metric.label}</p>
                <span className={`font-playfair text-xl font-medium mt-0.5 block ${isSelected ? 'text-[#b8902a]' : 'text-[#3d2415]'}`}>
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="bg-[rgba(255,255,255,0.60)] rounded-xl border border-[rgba(184,144,42,0.14)] p-4 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="font-cinzel text-[8px] tracking-[0.15em] uppercase text-[rgba(61,36,21,0.30)]">
              Trend — {selectedMetric.label}
            </p>
            <h5 className="font-garamond text-xs text-[#b8902a] mt-0.5 italic">Refining Guest Experience</h5>
          </div>
          <p className="font-mono text-[9px] text-[rgba(184,144,42,0.70)]">Resort: Optimal</p>
        </div>

        <div className="relative h-28 w-full mt-4 flex items-end">
          <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradientLight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b8902a" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#b8902a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="15" x2="200" y2="15" stroke="rgba(184,144,42,0.08)" strokeWidth="0.5" />
            <line x1="0" y1="40" x2="200" y2="40" stroke="rgba(184,144,42,0.08)" strokeWidth="0.5" />
            <line x1="0" y1="65" x2="200" y2="65" stroke="rgba(184,144,42,0.08)" strokeWidth="0.5" />

            <AnimatePresence mode="wait">
              <motion.path
                key={`${activeProperty}-${activeMetricId}-fill`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                d={`M 0 80 L 0 ${80 - selectedMetric.sparkline[0] * 0.75} L 40 ${80 - selectedMetric.sparkline[1] * 0.75} L 80 ${80 - selectedMetric.sparkline[2] * 0.75} L 120 ${80 - selectedMetric.sparkline[3] * 0.75} L 160 ${80 - selectedMetric.sparkline[4] * 0.75} L 200 ${80 - selectedMetric.sparkline[5] * 0.75} L 200 80 Z`}
                fill="url(#chartGradientLight)"
              />
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.path
                key={`${activeProperty}-${activeMetricId}-stroke`}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.8 }}
                d={`M 0 ${80 - selectedMetric.sparkline[0] * 0.75} C 20 ${80 - selectedMetric.sparkline[0] * 0.75}, 20 ${80 - selectedMetric.sparkline[1] * 0.75}, 40 ${80 - selectedMetric.sparkline[1] * 0.75} C 60 ${80 - selectedMetric.sparkline[1] * 0.75}, 60 ${80 - selectedMetric.sparkline[2] * 0.75}, 80 ${80 - selectedMetric.sparkline[2] * 0.75} C 100 ${80 - selectedMetric.sparkline[2] * 0.75}, 100 ${80 - selectedMetric.sparkline[3] * 0.75}, 120 ${80 - selectedMetric.sparkline[3] * 0.75} C 140 ${80 - selectedMetric.sparkline[3] * 0.75}, 140 ${80 - selectedMetric.sparkline[4] * 0.75}, 160 ${80 - selectedMetric.sparkline[4] * 0.75} C 180 ${80 - selectedMetric.sparkline[4] * 0.75}, 180 ${80 - selectedMetric.sparkline[5] * 0.75}, 200 ${80 - selectedMetric.sparkline[5] * 0.75}`}
                fill="none" stroke="#b8902a" strokeWidth="1.5"
              />
            </AnimatePresence>
            <circle cx="200" cy={80 - selectedMetric.sparkline[5] * 0.75} r="3.5" fill="#b8902a" className="animate-pulse" />
            <circle cx="200" cy={80 - selectedMetric.sparkline[5] * 0.75} r="7" fill="rgba(184,144,42,0.18)" className="animate-ping" />
          </svg>
        </div>

        <div className="flex items-center justify-between font-mono text-[8px] text-[rgba(61,36,21,0.30)] mt-2">
          <span>Q1 2024</span><span>Q2 2024</span><span>Q3 2024</span><span>Q4 2024</span><span>Q1 2025</span>
          <span className="text-[#b8902a] italic">CURRENT</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between font-cinzel text-[8px] text-[rgba(61,36,21,0.25)] tracking-[0.15em] border-t border-[rgba(184,144,42,0.10)] pt-3">
        <div className="flex items-center space-x-1.5">
          <Award size={10} className="text-[#b8902a]" />
          <span>SITE OF THE DAY</span>
        </div>
        <span>v1.0.8 SECURE</span>
      </div>
    </div>
  );
}
