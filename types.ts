
import React from 'react';

export enum UserType {
  OWNER = 'OWNER',
  INVESTOR = 'INVESTOR',
  PROSPECTIVE_TENANT = 'PROSPECTIVE_TENANT',
  CURRENT_TENANT = 'CURRENT_TENANT'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface GuaranteeItem {
  title: string;
  description: string;
  badge: React.ReactNode;
  color: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export interface ImageSize {
  label: '1K' | '2K' | '4K';
  value: '1K' | '2K' | '4K';
}
