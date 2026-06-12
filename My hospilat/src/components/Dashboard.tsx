/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Activity, Award, BarChart3, Star, Clock } from 'lucide-react';
import { PROJECTS_DATA } from '../data';

interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  icon: any;
  sparkline: number[];
}

export default function Dashboard() {
  const [activeProperty, setActiveProperty] = useState(0);
  const [activeMetricId, setActiveMetricId] = useState('occupancy');
  const [systemTime, setSystemTime] = useState('');

  // Update live-simulated clock on dashboard representational status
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
      name: 'L\'Horizon Alpine',
      metrics: [
        { id: 'occupancy', label: 'Occupancy Rate', value: '92.4%', change: '+4.2% YoY', icon: Activity, sparkline: [75, 80, 78, 85, 88, 92.4] },
        { id: 'satisfaction', label: 'Guest Satisfaction', value: '4.96/5', change: 'Excellent', icon: Star, sparkline: [4.9, 4.92, 4.95, 4.93, 4.96, 4.96] },
        { id: 'revenue', label: 'RevPAR Growth', value: '+28%', change: 'Premium Tier', icon: TrendingUp, sparkline: [18, 22, 20, 25, 26, 28] },
        { id: 'conversion', label: 'Booking Conversion', value: '4.8%', change: '+1.2% in App', icon: BarChart3, sparkline: [3.2, 3.8, 4.0, 4.2, 4.5, 4.8] },
      ],
      weeklyAverages: [82, 85, 88, 91, 93, 92]
    },
    {
      name: 'L\'Horizon Amalfi',
      metrics: [
        { id: 'occupancy', label: 'Occupancy Rate', value: '88.5%', change: '+6.1% YoY', icon: Activity, sparkline: [72, 75, 79, 82, 85, 88.5] },
        { id: 'satisfaction', label: 'Guest Satisfaction', value: '4.98/5', change: 'Top 1% Global', icon: Star, sparkline: [4.88, 4.9, 4.91, 4.94, 4.96, 4.98] },
        { id: 'revenue', label: 'RevPAR Growth', value: '+32%', change: 'Record High', icon: TrendingUp, sparkline: [15, 21, 24, 27, 30, 32] },
        { id: 'conversion', label: 'Booking Conversion', value: '6.2%', change: '+2.4% Direct', icon: BarChart3, sparkline: [4.1, 4.5, 5.0, 5.2, 5.8, 6.2] },
      ],
      weeklyAverages: [79, 81, 84, 87, 89, 88]
    },
    {
      name: 'L\'Horizon Kyoto',
      metrics: [
        { id: 'occupancy', label: 'Occupancy Rate', value: '94.6%', change: '+5.3% YoY', icon: Activity, sparkline: [82, 84, 88, 90, 93, 94.6] },
        { id: 'satisfaction', label: 'Guest Satisfaction', value: '4.97/5', change: 'Perfect Score', icon: Star, sparkline: [4.92, 4.93, 4.95, 4.97, 4.96, 4.97] },
        { id: 'revenue', label: 'RevPAR Growth', value: '+34%', change: 'Eco-Luxury Lead', icon: TrendingUp, sparkline: [20, 24, 28, 30, 32, 34] },
        { id: 'conversion', label: 'Booking Conversion', value: '5.9%', change: '+1.9% Custom', icon: BarChart3, sparkline: [3.8, 4.2, 4.5, 4.8, 5.3, 5.9] },
      ],
      weeklyAverages: [85, 87, 90, 92, 95, 94]
    }
  ];

  const currentProperty = properties[activeProperty];
  const selectedMetric = currentProperty.metrics.find(m => m.id === activeMetricId) || currentProperty.metrics[0];

  const handlePropertyChange = (index: number) => {
    setActiveProperty(index);
  };

  return (
    <div 
      id="hospitality-dashboard"
      className="glass-panel rounded-2xl p-6 border border-white/40 shadow-2xl relative overflow-hidden flex flex-col justify-between w-full h-full text-luxury-dark"
    >
      {/* Decorative organic gold background reflection */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-luxury-gold"></span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-luxury-dark/60">
              OPERATIONAL PERFORMANCE TELEMETRY
            </span>
          </div>
          <div className="flex items-center space-x-1.5 font-mono text-[10px] text-luxury-gold font-bold bg-white/60 py-1 px-2.5 rounded border border-black/5 shadow-sm">
            <Clock size={11} />
            <span>{systemTime || '14:24:00'} UTC</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-b border-black/5 pb-3">
          <h4 className="font-serif text-lg tracking-wide text-luxury-taupe font-medium">
            Performance Index
          </h4>
          <div className="flex space-x-1 bg-black/5 p-1 rounded-lg border border-black/5">
            {properties.map((prop, idx) => (
              <button
                key={prop.name}
                onClick={() => handlePropertyChange(idx)}
                className={`text-[9px] font-sans font-medium uppercase tracking-wider py-1 px-3 rounded transition-all duration-300 ${
                  activeProperty === idx 
                    ? 'bg-luxury-gold text-white shadow font-semibold' 
                    : 'text-luxury-dark/60 hover:text-luxury-dark'
                }`}
              >
                {prop.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Micro Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6 bg-black/5 rounded-xl p-2 border border-black/5">
        {currentProperty.metrics.map((metric) => {
          const MIcon = metric.icon;
          const isSelected = activeMetricId === metric.id;
          return (
            <div
              key={metric.id}
              onClick={() => setActiveMetricId(metric.id)}
              className={`p-3 rounded-lg border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isSelected 
                  ? 'bg-white/90 border-luxury-gold/50 shadow-sm' 
                  : 'bg-transparent border-transparent hover:bg-white/40 hover:border-black/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`p-1.5 rounded-md ${isSelected ? 'bg-luxury-gold/20 text-luxury-gold' : 'bg-black/5 text-luxury-dark/55'}`}>
                  <MIcon size={14} />
                </span>
                <span className={`font-mono text-[9px] tracking-wider font-semibold ${isSelected ? 'text-luxury-gold' : 'text-emerald-600'}`}>
                  {metric.change}
                </span>
              </div>
              <div className="mt-2.5">
                <p className="text-[10px] uppercase font-sans tracking-wide text-luxury-dark/50">
                  {metric.label}
                </p>
                <div className="flex items-baseline space-x-1.5 mt-0.5">
                  <span className={`font-serif text-xl font-light ${isSelected ? 'text-luxury-gold' : 'text-luxury-taupe'}`}>
                    {metric.value}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Graph Rendering Area */}
      <div className="bg-[#fbfbf9]/95 rounded-xl border border-black/5 p-4 flex-1 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="font-sans text-[10px] tracking-wider uppercase text-luxury-dark/40">
              Live Core Parameter Trend ({selectedMetric.label})
            </p>
            <h5 className="font-serif text-xs tracking-wide text-luxury-gold-dark mt-0.5">
              Refining Guest Experience through custom digital & physical layouts
            </h5>
          </div>
          <p className="font-mono text-xs text-luxury-gold font-light">
            Resort Index: Optimal
          </p>
        </div>

        {/* Custom SVG Line Chart */}
        <div className="relative h-28 w-full mt-4 flex items-end">
          <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c5a059" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#c5a059" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Simulated Grid Lines */}
            <line x1="0" y1="15" x2="200" y2="15" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5" />
            <line x1="0" y1="40" x2="200" y2="40" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5" />
            <line x1="0" y1="65" x2="200" y2="65" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5" />

            {/* Sparkline gradient fill area */}
            <AnimatePresence mode="wait">
              <motion.path
                key={`${activeProperty}-${activeMetricId}-fill`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                d={`M 0 80 
                    L 0 ${80 - selectedMetric.sparkline[0] * 0.75} 
                    L 40 ${80 - selectedMetric.sparkline[1] * 0.75} 
                    L 80 ${80 - selectedMetric.sparkline[2] * 0.75} 
                    L 120 ${80 - selectedMetric.sparkline[3] * 0.75} 
                    L 160 ${80 - selectedMetric.sparkline[4] * 0.75} 
                    L 200 ${80 - selectedMetric.sparkline[5] * 0.75} 
                    L 200 80 Z`}
                fill="url(#chartGradient)"
              />
            </AnimatePresence>

            {/* Sparkline Stroke line */}
            <AnimatePresence mode="wait">
              <motion.path
                key={`${activeProperty}-${activeMetricId}-stroke`}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8 }}
                d={`M 0 ${80 - selectedMetric.sparkline[0] * 0.75} 
                    C 20 ${80 - selectedMetric.sparkline[0] * 0.75}, 20 ${80 - selectedMetric.sparkline[1] * 0.75}, 40 ${80 - selectedMetric.sparkline[1] * 0.75}
                    C 60 ${80 - selectedMetric.sparkline[1] * 0.75}, 60 ${80 - selectedMetric.sparkline[2] * 0.75}, 80 ${80 - selectedMetric.sparkline[2] * 0.75}
                    C 100 ${80 - selectedMetric.sparkline[2] * 0.75}, 100 ${80 - selectedMetric.sparkline[3] * 0.75}, 120 ${80 - selectedMetric.sparkline[3] * 0.75}
                    C 140 ${80 - selectedMetric.sparkline[3] * 0.75}, 140 ${80 - selectedMetric.sparkline[4] * 0.75}, 160 ${80 - selectedMetric.sparkline[4] * 0.75}
                    C 180 ${80 - selectedMetric.sparkline[4] * 0.75}, 180 ${80 - selectedMetric.sparkline[5] * 0.75}, 200 ${80 - selectedMetric.sparkline[5] * 0.75}`}
                fill="none"
                stroke="#c5a059"
                strokeWidth="1.5"
              />
            </AnimatePresence>

            {/* Glow dot on last node */}
            <circle 
              cx="200" 
              cy={80 - selectedMetric.sparkline[5] * 0.75} 
              r="3" 
              fill="#c5a059" 
              className="animate-pulse"
            />
          </svg>
        </div>

        {/* Timelines labels */}
        <div className="flex items-center justify-between font-mono text-[8px] text-luxury-dark/40 mt-2">
          <span>Q1 2024</span>
          <span>Q2 2024</span>
          <span>Q3 2024</span>
          <span>Q4 2024</span>
          <span>Q1 2025</span>
          <span className="text-luxury-gold italic">CURRENT</span>
        </div>
      </div>

      {/* Footer system details */}
      <div className="mt-4 flex items-center justify-between font-mono text-[9px] text-luxury-dark/40 border-t border-black/5 pt-3">
        <div className="flex items-center space-x-1.5">
          <Award size={10} className="text-luxury-gold" />
          <span>AWARDS: SITE OF THE DAY</span>
        </div>
        <span>SYSTEM v1.0.8 SECURE</span>
      </div>
    </div>
  );
}
