"use client";

import React, { useState, useEffect } from 'react';
import type { Transaction, TransactionStatus } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { arSA } from 'date-fns/locale'; // For Arabic date formatting
import { AlertTriangle, CheckCircle2, Clock, DollarSign as DollarSignLucide, ShoppingCart, Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HCoinIcon } from '@/components/ui/h-coin-icon';
import { Skeleton } from '../ui/skeleton';
import { ClientFormattedNumber } from '../ui/ClientFormattedNumber';

interface TransactionHistoryProps {
  transactions: Transaction[];
  currentLanguage?: 'ar' | 'en';
  translations: {
    date: string;
    description: string;
    appCurrencyAmount: string;
    usdAmount: string;
    status: string;
    noTransactions: string;
    statusSuccessful: string;
    statusFailed: string;
    statusPending: string;
  };
}

const getStatusVariant = (status: TransactionStatus): "default" | "destructive" | "secondary" => {
  switch (status) {
    case 'successful':
      return 'default'; 
    case 'failed':
      return 'destructive';
    case 'pending':
      return 'secondary'; 
    default:
      return 'default';
  }
};

const getTypeIcon = (type: Transaction['type']): React.ReactNode => {
    const iconClass = "h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0";
    switch(type) {
        case 'purchase': return <ShoppingCart className={iconClass} />;
        case 'bonus': return <Award className={iconClass} />;
        default: return <DollarSignLucide className={iconClass} />;
    }
}

// A client-side only component to format the date
const ClientFormattedDate = ({ date, lang }: { date: string, lang: 'ar' | 'en' }) => {
    const [formattedDate, setFormattedDate] = useState<string | null>(null);

    useEffect(() => {
        setFormattedDate(format(new Date(date), 'PPpp', { locale: lang === 'ar' ? arSA : undefined }));
    }, [date, lang]);

    if (!formattedDate) {
        return <Skeleton className="h-4 w-32" />;
    }

    return <>{formattedDate}</>;
};

export function TransactionHistory({ transactions, currentLanguage = 'ar', translations }: TransactionHistoryProps) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        <AlertTriangle className="mx-auto h-12 w-12 mb-4 text-primary" />
        <p>{translations.noTransactions}</p>
      </div>
    );
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <ScrollArea className="h-[400px] rounded-md border border-border shadow-sm">
      <Table>
        <TableHeader className="sticky top-0 bg-card z-10">
          <TableRow>
            <TableHead>{translations.date}</TableHead>
            <TableHead>{translations.description}</TableHead>
            <TableHead className="text-center">{translations.appCurrencyAmount}</TableHead>
            <TableHead className="text-center">{translations.usdAmount}</TableHead>
            <TableHead className="text-right rtl:text-left">{translations.status}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTransactions.map((transaction) => (
            <TableRow key={transaction.id} className="hover:bg-muted/20">
              <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                <ClientFormattedDate date={transaction.date} lang={currentLanguage} />
              </TableCell>
              <TableCell className="text-sm flex items-center">
                {getTypeIcon(transaction.type)}
                {transaction.description}
              </TableCell>
              <TableCell className="text-center font-mono text-sm">
                {transaction.amountAppCurrency !== null ? (
                  <span className={cn("flex items-center justify-center gap-1", transaction.amountAppCurrency > 0 ? 'text-green-500' : transaction.amountAppCurrency < 0 ? 'text-red-500' : 'text-foreground')}>
                    {transaction.amountAppCurrency > 0 ? '+' : ''}
                    <ClientFormattedNumber value={transaction.amountAppCurrency} />
                    <HCoinIcon className="h-3 w-3" />
                  </span>
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </TableCell>
              <TableCell className="text-center font-mono text-sm">
                {transaction.amountUSD !== null ? (
                  <span className={cn(transaction.amountUSD > 0 ? 'text-green-500' : transaction.amountUSD < 0 ? 'text-red-500' : 'text-foreground')}>
                    {transaction.amountUSD > 0 ? '+' : ''}
                    <ClientFormattedNumber value={transaction.amountUSD} options={{ style: 'currency', currency: 'USD' }} />
                  </span>
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </TableCell>
              <TableCell className="text-right rtl:text-left">
                <Badge 
                  variant={getStatusVariant(transaction.status)} 
                  className={cn(
                    "text-xs px-2 py-0.5",
                    transaction.status === 'successful' && "bg-green-500/20 text-green-700 border-green-500/30",
                    transaction.status === 'pending' && "bg-yellow-500/20 text-yellow-700 border-yellow-500/30",
                    transaction.status === 'failed' && "bg-red-500/20 text-red-700 border-red-500/30"
                  )}
                >
                  {transaction.status === 'successful' && <CheckCircle2 className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />}
                  {transaction.status === 'pending' && <Clock className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />}
                  {transaction.status === 'failed' && <AlertTriangle className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />}
                  {transaction.status === 'successful' ? translations.statusSuccessful :
                   transaction.status === 'failed' ? translations.statusFailed :
                   translations.statusPending}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
