/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LucideIcon } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Design';
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string[];
}

export interface NavItem {
  label: string;
  href: string;
}
