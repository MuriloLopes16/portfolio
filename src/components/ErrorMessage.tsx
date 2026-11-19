import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Ocorreu um erro',
  message,
  onRetry,
  className = '',
}) => {
  return (
    <div
      className={`p-6 rounded-xl border border-red-900/50 bg-red-950/20 text-red-200 flex flex-col items-center text-center ${className}`}
      role="alert"
    >
      <AlertCircle className="w-8 h-8 text-red-400 mb-2" />
      <h3 className="font-semibold text-lg text-red-100">{title}</h3>
      <p className="mt-1 text-sm text-red-300/90 max-w-md">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry} className="mt-4">
          Tentar novamente
        </Button>
      )}
    </div>
  );
};
