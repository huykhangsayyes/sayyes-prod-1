'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Dancing_Script, Yeseva_One } from 'next/font/google';

const dancingScript = Dancing_Script({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' });
const yesevaOne = Yeseva_One({ subsets: ['latin'], weight: ['400'], display: 'swap' });

const images = [
  '/1.png',
  '/2.png',
  '/3.png',
  '/4.png',
  '/5.png',
  '/6.png',
];

export default function WeddingGallery() {
  const [openDoors, setOpenDoors] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const timer = setTimeout(() => setOpenDoors(true), 300); // mở rất sớm
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* ==================== GALLERY ẢNH ==================== */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          minHeight: '100vh',
          backgroundColor: '#000',
          margin: 0,
          padding: 0,
        }}
      >
        {images.map((src, index) => (
          <div key={index} style={{ width: '100%', marginBottom: 0 }}>
            <Image
              src={src}
              alt={`Ảnh ${index + 1}`}
              width={1200}
              height={800}
              sizes="100vw"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              priority={index < 2}
              quality={85}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* ==================== CỬA MỞ RA HẾT LUÔN (180°) ==================== */}
      <motion.div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          pointerEvents: 'none',
        }}
        initial={{ backgroundColor: '#f5fdff' }}
        animate={{ backgroundColor: openDoors ? 'transparent' : '#f5fdff' }}
        transition={{ duration: 3, ease: 'easeOut' }}
      >
        {/* Cánh trái */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50%',
            height: '100%',
            backgroundColor: '#f5fdff',
            boxShadow: '18px 0 50px rgba(0,0,0,0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: isMobile ? '30px 15px' : '40px 20px',
            transformOrigin: 'left center',
          }}
          animate={{ rotateY: openDoors ? -180 : 0 }}
          transition={{ duration: 3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div style={{ fontSize: '58px', marginBottom: '16px' }}>🌿</div>
          <h1
            style={{
              fontFamily: dancingScript.style.fontFamily,
              fontSize: isMobile ? '2.8rem' : 'clamp(3.4rem, 9vw, 6.5rem)',
              color: '#2e4a3a',
              letterSpacing: '-2px',
              lineHeight: 1,
            }}
          >
            Tấn Phú &amp; Thu Cúc
          </h1>
          <p
            style={{
              fontFamily: yesevaOne.style.fontFamily,
              fontSize: isMobile ? '1.35rem' : '1.7rem',
              color: '#5a8f6e',
              marginTop: '14px',
            }}
          >
            20.03.2023
          </p>
        </motion.div>

        {/* Cánh phải */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '50%',
            height: '100%',
            backgroundColor: '#f5fdff',
            boxShadow: '-18px 0 50px rgba(0,0,0,0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: isMobile ? '30px 15px' : '40px 20px',
            transformOrigin: 'right center',
          }}
          animate={{ rotateY: openDoors ? 180 : 0 }}
          transition={{ duration: 3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div style={{ fontSize: '58px', marginBottom: '16px' }}>🌿</div>
          <p
            style={{
              fontFamily: dancingScript.style.fontFamily,
              fontSize: isMobile ? '1.75rem' : '2rem',
              color: '#2e4a3a',
              lineHeight: 1.35,
              maxWidth: '92%',
            }}
          >
            Rooted in Love,<br />
            Growing Together
          </p>
        </motion.div>
      </motion.div>

      {/* ==================== ICON + POPUP QR ==================== */}
      <button
        onClick={() => setShowQR(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '56px',
          height: '56px',
          backgroundColor: '#5a8f6e',
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 4px 20px rgba(90, 143, 110, 0.4)',
          zIndex: 200,
          border: 'none',
          cursor: 'pointer',
        }}
      >
        💝
      </button>

      {showQR && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setShowQR(false)}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              backgroundColor: '#f5fdff',
              width: 'min(380px, 95vw)',
              maxWidth: '380px',
              borderRadius: '24px',
              padding: '28px 20px',
              textAlign: 'center',
              boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowQR(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '32px', color: '#666', background: 'none', border: 'none' }}
            >
              ✕
            </button>

            <div style={{ fontSize: '42px', marginBottom: '12px' }}>💝</div>
            <h2 style={{ fontSize: 'clamp(1.7rem, 5.5vw, 1.95rem)', color: '#2e4a3a', fontFamily: 'Playfair Display, serif', marginBottom: '10px' }}>
              Cảm ơn bạn đã đến dự đám cưới của chúng mình ❤️
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 4vw, 1.15rem)', color: '#555', marginBottom: '24px', lineHeight: 1.5 }}>
              Nếu bạn muốn gửi lời chúc hoặc món quà nhỏ,<br />
              hãy quét mã QR bên dưới nhé!
            </p>

            <Image
              src="/QR-cut.jpg"
              alt="QR nhận tiền"
              width={280}
              height={280}
              sizes="(max-width: 768px) 85vw, 280px"
              style={{ borderRadius: '16px', margin: '0 auto 20px', boxShadow: '0 8px 25px rgba(0,0,0,0.15)', maxWidth: '85%', height: 'auto' }}
            />

            <p style={{ fontSize: 'clamp(0.95rem, 3.5vw, 1rem)', color: '#5a8f6e', fontStyle: 'italic', lineHeight: 1.5 }}>
              Mọi sự góp vui đều là món quà lớn nhất với Tấn Phú &amp; Thu Cúc
            </p>
          </motion.div>
        </div>
      )}
    </>
  );
}