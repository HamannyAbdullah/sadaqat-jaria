'use client';

import React from 'react';
import InstallAppButton from './InstallAppButton';

export default function PWAInstallPrompt({ 
  variant = "button",
  className = ""
}: { 
  variant?: "button" | "banner" | "pill" | "hero";
  className?: string;
}) {
  return <InstallAppButton variant={variant} className={className} />;
}
