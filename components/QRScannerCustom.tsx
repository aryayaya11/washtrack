'use client';

import React, { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';

export default function QRScannerCustom({ onScan }: { onScan: (code: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  const onScanRef = useRef(onScan);

  useEffect(() => {
    onScanRef.current = onScan;
  }, [onScan]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let requestAnimationFrameId: number;
    let isMounted = true;
    let lastScanTime = 0;
    const scanInterval = 100; // Throttle to 10 scans per second to free CPU and keep preview smooth

    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (!isMounted) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }
        stream = mediaStream;
      } catch {
        // Fallback to any camera if environment camera fails
        try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (!isMounted) {
            fallbackStream.getTracks().forEach((track) => track.stop());
            return;
          }
          stream = fallbackStream;
        } catch (fallbackErr) {
          if (isMounted) {
            const errorMsg = fallbackErr instanceof Error ? fallbackErr.message : 'Akses kamera ditolak atau tidak ditemukan.';
            setError(errorMsg);
          }
          return;
        }
      }

      if (isMounted && videoRef.current && stream) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((playErr) => {
            console.warn('Video play was interrupted or prevented (expected on unmount):', playErr);
          });
        }
        requestAnimationFrameId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (!isMounted) return;

      if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        const now = Date.now();
        if (now - lastScanTime >= scanInterval) {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          
          if (canvas) {
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (ctx) {
              lastScanTime = now;

              // 640px provides significantly better details for small/distant QR codes than 480px
              const maxScanWidth = 640; 
              const displayWidth = video.videoWidth;
              const displayHeight = video.videoHeight;
              
              let scanWidth = displayWidth;
              let scanHeight = displayHeight;
              if (displayWidth > maxScanWidth) {
                const ratio = maxScanWidth / displayWidth;
                scanWidth = maxScanWidth;
                scanHeight = displayHeight * ratio;
              }

              // Resize canvas only if dimensions changed
              if (canvas.width !== scanWidth || canvas.height !== scanHeight) {
                canvas.width = scanWidth;
                canvas.height = scanHeight;
              }

              ctx.drawImage(video, 0, 0, scanWidth, scanHeight);

              const imageData = ctx.getImageData(0, 0, scanWidth, scanHeight);
              const code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: 'attemptBoth',
              });

              if (code && code.data) {
                onScanRef.current(code.data);
                // Pause scanning temporarily to let the user see the result/avoid repeat alerts
                setTimeout(() => {
                  if (isMounted) {
                    requestAnimationFrameId = requestAnimationFrame(tick);
                  }
                }, 1500);
                return;
              }
            }
          }
        }
      }
      
      if (isMounted) {
        requestAnimationFrameId = requestAnimationFrame(tick);
      }
    };

    startCamera();

    return () => {
      isMounted = false;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (requestAnimationFrameId) {
        cancelAnimationFrame(requestAnimationFrameId);
      }
    };
  }, []);

  if (error) {
    return (
      <div className="p-6 text-center bg-red-50 text-red-600 rounded-xl">
        <div className="text-3xl mb-2">📸❌</div>
        <p className="font-bold text-sm mb-1">Kamera Gagal Akses</p>
        <p className="text-xs">{error}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-black">
      <video ref={videoRef} className="w-full h-auto object-cover" muted playsInline />
      <canvas ref={canvasRef} className="hidden" />
      {/* Target overlay */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-48 h-48 border-2 border-cyan-400 rounded-2xl relative">
           <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-cyan-400 -mt-1 -ml-1" />
           <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-cyan-400 -mt-1 -mr-1" />
           <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-cyan-400 -mb-1 -ml-1" />
           <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-cyan-400 -mb-1 -mr-1" />
        </div>
      </div>
    </div>
  );
}
