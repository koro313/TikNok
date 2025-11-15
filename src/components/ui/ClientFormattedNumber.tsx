"use client";

import React, { useState, useEffect } from 'react';
import { Skeleton } from './skeleton';

interface ClientFormattedNumberProps {
  value: number;
  className?: string;
  options?: Intl.NumberFormatOptions;
}

export const ClientFormattedNumber = ({ value, className, options }: ClientFormattedNumberProps) => {
    const [formattedNumber, setFormattedNumber] = useState<string | null>(null);

    useEffect(() => {
        setFormattedNumber(value.toLocaleString(undefined, options));
    }, [value, options]);

    if (formattedNumber === null) {
        return <Skeleton className="h-4 w-12 inline-block" />;
    }

    return <span className={className}>{formattedNumber}</span>;
};
