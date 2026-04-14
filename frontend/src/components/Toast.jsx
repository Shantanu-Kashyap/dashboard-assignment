import React from 'react';
import { useToast } from '../context/ToastContext';

export default function Toast() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm">
      {toasts.map((toast) => {
        let bgColor = 'bg-blue-50 border-blue-200 text-blue-800';
        let icon = '✓';

        if (toast.type === 'success') {
          bgColor = 'bg-green-50 border-green-200 text-green-800';
          icon = '✓';
        } else if (toast.type === 'error') {
          bgColor = 'bg-red-50 border-red-200 text-red-800';
          icon = '✕';
        } else if (toast.type === 'warning') {
          bgColor = 'bg-yellow-50 border-yellow-200 text-yellow-800';
          icon = '⚠';
        }

        return (
          <div
            key={toast.id}
            className={`border ${bgColor} px-4 py-3 rounded-lg shadow-lg animate-fadeIn flex items-start justify-between`}
          >
            <div className="flex items-start space-x-3">
              <span className="font-bold mt-0.5">{icon}</span>
              <p className="text-sm font-medium leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-current opacity-50 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
