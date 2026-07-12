'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface Props {
  onPick: (file: File) => void;
  preview?: string;
  previewClassName?: string;
  cameraFacing?: 'environment' | 'user';
  cameraLabel?: string;
  uploadLabel?: string;
}

/**
 * Two explicit choices:
 *  - "Take Photo" opens a live in-app camera via getUserMedia (works on desktop
 *    and mobile). If the camera can't be accessed it falls back to a file input
 *    with the `capture` hint.
 *  - "Upload File" opens the gallery / file browser.
 */
export default function ImagePicker({
  onPick,
  preview,
  previewClassName = 'preview',
  cameraFacing = 'environment',
  cameraLabel = 'Take Photo',
  uploadLabel = 'Upload File',
}: Props) {
  const uploadInput = useRef<HTMLInputElement>(null);
  const fallbackInput = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [camOpen, setCamOpen] = useState(false);
  const [camError, setCamError] = useState('');

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const openCamera = useCallback(async () => {
    setCamError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamOpen(true);
      setCamError('This browser does not support in-app camera access. Use "Upload File" instead.');
      return;
    }
    setCamOpen(true);
    // Wait a tick so the <video> element is mounted before attaching the stream.
    await new Promise((r) => setTimeout(r, 0));
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: cameraFacing } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      // Keep the modal open and explain — never silently open the file dialog.
      const e = err as DOMException;
      let msg = 'Could not access the camera.';
      if (e.name === 'NotAllowedError') {
        msg = 'Camera permission was blocked. Allow camera access in your browser, then retry.';
      } else if (e.name === 'NotFoundError' || e.name === 'DevicesNotFoundError') {
        msg = 'No camera was found on this device.';
      } else if (e.name === 'NotReadableError') {
        msg = 'The camera is already in use by another app.';
      } else if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
        msg = 'Camera needs HTTPS or localhost. Open the app at http://localhost:3000.';
      }
      setCamError(msg);
    }
  }, [cameraFacing]);

  const closeCamera = useCallback(() => {
    stopStream();
    setCamOpen(false);
  }, [stopStream]);

  const capture = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          onPick(new File([blob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' }));
        }
        closeCamera();
      },
      'image/jpeg',
      0.92,
    );
  }, [onPick, closeCamera]);

  // Clean up the stream if the component unmounts while the camera is open.
  useEffect(() => stopStream, [stopStream]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onPick(file);
    e.target.value = '';
  }

  return (
    <div>
      {/* Hidden inputs: upload (gallery) + camera fallback (native capture) */}
      <input ref={uploadInput} type="file" accept="image/*" hidden onChange={handleFile} />
      <input
        ref={fallbackInput}
        type="file"
        accept="image/*"
        capture={cameraFacing}
        hidden
        onChange={handleFile}
      />

      <div className="picker">
        <button type="button" className="picker-btn" onClick={openCamera}>
          <span className="ic">📷</span>
          {cameraLabel}
          <small>Use camera</small>
        </button>
        <button type="button" className="picker-btn" onClick={() => uploadInput.current?.click()}>
          <span className="ic">🖼️</span>
          {uploadLabel}
          <small>From device</small>
        </button>
      </div>

      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={previewClassName} src={preview} alt="Preview" />
      )}

      {camOpen && (
        <div className="cam-modal" role="dialog" aria-modal="true">
          <div className="cam-inner">
            {camError ? (
              <div className="cam-error-box">
                <div style={{ fontSize: '2rem' }}>🚫</div>
                <p>{camError}</p>
              </div>
            ) : (
              <video ref={videoRef} className="cam-video" playsInline muted autoPlay />
            )}
            <div className="cam-controls">
              <button type="button" className="btn secondary" onClick={closeCamera}>
                Cancel
              </button>
              {camError ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    closeCamera();
                    uploadInput.current?.click();
                  }}
                >
                  Upload Instead
                </button>
              ) : (
                <button type="button" className="btn" onClick={capture}>
                  ● Capture
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
