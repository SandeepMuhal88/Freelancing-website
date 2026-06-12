/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ResortMetric {
  occupancy: number; // e.g. 92%
  satisfaction: number; // e.g. 4.9
  revenueGrowth: number; // e.g. 18.5%
  conversionRate: number; // e.g. 4.8%
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  metrics: {
    firstLabel: string;
    firstValue: string;
    secondLabel: string;
    secondValue: string;
  };
  details: string[];
}

export interface ExpertiseService {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  property: string;
  rating: number;
}
