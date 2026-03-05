'use client';

import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                style: {
                    background: '#fff',
                    color: '#4d00b2',
                    border: '1px solid rgba(0,0,0,0.1)',
                },
            }}
        />
    );
}
