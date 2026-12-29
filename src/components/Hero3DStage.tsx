import React, { useMemo, useRef, useState } from 'react';
import { BOOKS_CATALOGUE, COURSES_CATALOGUE } from '../data/catalogue';
import { ResourceArt } from './ResourceArt';
import { formatLength, formatPrice } from '../utils/searchEngine';
import type { AnyResource, BookResource, CourseResource, ResourceType } from '../types';

interface Hero3DStageProps {
  mode: ResourceType | null;
  onOpenPreview: (item: AnyResource) => void;
}

const SPINE_HEX: Record<string, string> = {
  navy: '#0F1326',
  pearl: '#DDD7CA',
  coral: '#B83B31',
  slate: '#181C2E',
  terracotta: '#7D3127',
  linen: '#C8C0B0',
  indigo: '#141B3B',
  sand: '#BCAE94'
};

interface Book3DProps {
  book: BookResource;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
  animClass?: string;
}

const Book3D: React.FC<Book3DProps> = ({
  book,
  className = '',
  style,
  onClick,
  animClass = 'animate-book-orbit-a'
}) => {
  const spineBg = SPINE_HEX[book.coverTone] ?? '#14182D';

  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      aria-label={`Preview book: ${book.title} by ${book.creator}`}
      className={`group book-3d-shell cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] rounded-lg ${animClass} ${className}`}
    >
      {/* Left 3D Linen Spine */}
      <div
        aria-hidden="true"
        className="book-3d-spine shadow-[inset_0_0_8px_rgba(0,0,0,0.4)]"
        style={{ backgroundColor: spineBg }}
      />
      {/* Right 3D Layered Paper Block */}
      <div aria-hidden="true" className="book-3d-pages" />
      {/* Top 3D Paper Edge */}
      <div aria-hidden="true" className="book-3d-top" />

      {/* Front Glossy Hardcover */}
      <div className="book-3d-front glossy-sweep rounded-r-xl rounded-l-[3px] overflow-hidden shadow-[0_26px_54px_-16px_rgba(4,6,16,0.72)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-[1.06]">
        <ResourceArt item={book} size="card" hideCaption className="w-full h-full" />
        {/* Soft studio scrim for readable title */}
        <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 bg-gradient-to-t from-[#0D1020]/90 via-[#0D1020]/45 to-transparent text-left">
          <p className="text-[10px] sm:text-[11px] font-medium text-[#FF9B93] leading-none truncate">
            {book.category}
          </p>
          <p className="font-display text-[11px] sm:text-[13px] font-medium text-[#F4F1EA] leading-tight line-clamp-2 mt-1">
            {book.title}
          </p>
          <p className="text-[10px] text-[#B6BBCF] tabular-nums mt-0.5">
            {formatPrice(book.priceInr)}
          </p>
        </div>
      </div>
    </button>
  );
};

interface CoursePlate3DProps {
  course: CourseResource;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
  animClass?: string;
}

const CoursePlate3D: React.FC<CoursePlate3DProps> = ({
  course,
  className = '',
  style,
  onClick,
  animClass = 'animate-book-orbit-b'
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      aria-label={`Preview course: ${course.title} by ${course.creator}`}
      className={`group preserve-3d cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] rounded-2xl ${animClass} ${className}`}
    >
      <div className="relative w-full h-full rounded-2xl bg-[#F4F1EA] text-[#14182D] p-2 sm:p-2.5 shadow-[0_28px_56px_-16px_rgba(4,6,16,0.68),inset_0_1px_0_#fff] ring-1 ring-white/40 transition-transform duration-300 group-hover:scale-[1.06] preserve-3d">
        {/* Slight 3D back thickness edge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-[#CFC8B9]"
          style={{ transform: 'translateZ(-8px)' }}
        />
        <div className="aspect-[16/10] w-full rounded-xl overflow-hidden glossy-sweep relative">
          <ResourceArt item={course} size="card" hideCaption className="w-full h-full" />
        </div>
        <div className="pt-2 px-1 pb-0.5 text-left">
          <p className="text-[10px] font-semibold text-[#FF5A4E] truncate">{course.category}</p>
          <p className="text-[11px] sm:text-xs font-semibold text-[#14182D] leading-tight line-clamp-1 mt-0.5">
            {course.title}
          </p>
          <p className="text-[10px] text-[#5C6074] tabular-nums mt-0.5">
            {formatPrice(course.priceInr)} · {formatLength(course)}
          </p>
        </div>
      </div>
    </button>
  );
};

export const Hero3DStage: React.FC<Hero3DStageProps> = ({ mode, onOpenPreview }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Curate a genuinely DIVERSE cross-genre cast (NOT just Design!)
  const showcaseBooks = useMemo(() => {
    const ids = [
      'bk-cosmos',           // Science & Space (Center hero in Book/All mode)
      'bk-1984',             // Fiction Classic (Left wing)
      'bk-wings-of-fire',    // Biography / India (Right wing)
      'bk-salt-fat-acid-heat', // Cooking & Culinary (Upper right)
      'bk-everyday-things'   // Design studio photo (Lower left accent)
    ];
    return ids
      .map((id) => BOOKS_CATALOGUE.find((b) => b.id === id))
      .filter((b): b is BookResource => Boolean(b));
  }, []);

  const showcaseCourses = useMemo(() => {
    const ids = [
      'cs-yale-wellbeing',       // Health & Wellness
      'cs-spanish-beginners',    // Languages
      'cs-music-theory-edinburgh', // Music & Arts
      'cs-yale-financial-markets', // Finance
      'cs-cs50-python-intro'     // Programming studio photo
    ];
    return ids
      .map((id) => COURSES_CATALOGUE.find((c) => c.id === id))
      .filter((c): c is CourseResource => Boolean(c));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 12).toFixed(2)),
      ry: Number((nx * 14).toFixed(2))
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const showCoursesFront = mode === 'course';
  const showBooksFront = mode === 'book';

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive 3D showcase of books and courses across genres"
      className="lg:col-span-6 relative h-[430px] sm:h-[490px] lg:h-[550px] flex items-center justify-center scene-3d select-none"
    >
      {/* Interactive 3D Camera Rig */}
      <div
        className="relative w-full h-full flex items-center justify-center preserve-3d"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
              : 'transform 0.14s ease-out'
        }}
      >
        {/* Soft Ambient Studio Core Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#FF5A4E]/22 via-[#F4F1EA]/12 to-[#4C64FF]/14 blur-3xl animate-core-pulse"
          style={{ transform: 'translateZ(-90px)' }}
        />

        {/* Rotating 3D Orbital Ring 1 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#F4F1EA]/16 animate-orbit-slow"
          style={{
            boxShadow: '0 0 40px rgba(255, 90, 78, 0.08) inset'
          }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FF5A4E] shadow-[0_0_16px_rgba(255,90,78,0.85)]" />
          <span className="absolute -bottom-1 left-1/3 w-1.5 h-1.5 rounded-full bg-[#F4F1EA]/80" />
        </div>

        {/* Rotating 3D Orbital Ring 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-[#FF5A4E]/26 animate-orbit-reverse"
        >
          <span className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-[#F4F1EA] shadow-[0_0_12px_rgba(244,241,234,0.85)]" />
        </div>

        {/* === MIXED ALL-GENRE DEFAULT 3D CONSTELLATION (mode === null) === */}
        {!showCoursesFront && !showBooksFront && (
          <>
            {/* Center Hero 3D Book: Cosmos (Science & Space) */}
            {showcaseBooks[0] && (
              <Book3D
                book={showcaseBooks[0]}
                onClick={() => onOpenPreview(showcaseBooks[0])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '56px',
                    '--rot-y': '-20deg',
                    '--rot-x': '7deg',
                    '--rot-z': '-2deg'
                  } as React.CSSProperties
                }
                className="absolute w-[142px] sm:w-[172px] aspect-[3/4] z-30"
              />
            )}

            {/* Left Back 3D Book: 1984 (Fiction Classic) */}
            {showcaseBooks[1] && (
              <Book3D
                book={showcaseBooks[1]}
                onClick={() => onOpenPreview(showcaseBooks[1])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '-12px',
                    '--rot-y': '24deg',
                    '--rot-x': '10deg',
                    '--rot-z': '-8deg',
                    animationDelay: '-1.4s'
                  } as React.CSSProperties
                }
                className="absolute left-0 sm:left-4 top-8 sm:top-10 w-[112px] sm:w-[134px] aspect-[3/4] z-20"
              />
            )}

            {/* Right Upper 3D Book: Wings of Fire (Biography) */}
            {showcaseBooks[2] && (
              <Book3D
                book={showcaseBooks[2]}
                onClick={() => onOpenPreview(showcaseBooks[2])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '10px',
                    '--rot-y': '-28deg',
                    '--rot-x': '9deg',
                    '--rot-z': '7deg',
                    animationDelay: '-2.6s'
                  } as React.CSSProperties
                }
                className="absolute right-0 sm:right-3 top-6 sm:top-10 w-[116px] sm:w-[138px] aspect-[3/4] z-20"
              />
            )}

            {/* Bottom Left 3D Course Plate: Spanish for Beginners (Languages) */}
            {showcaseCourses[1] && (
              <CoursePlate3D
                course={showcaseCourses[1]}
                onClick={() => onOpenPreview(showcaseCourses[1])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '42px',
                    '--rot-y': '18deg',
                    '--rot-x': '8deg',
                    '--rot-z': '-5deg',
                    animationDelay: '-0.8s'
                  } as React.CSSProperties
                }
                className="absolute left-0 sm:left-2 bottom-10 sm:bottom-12 w-[150px] sm:w-[186px] z-30"
              />
            )}

            {/* Bottom Right 3D Course Plate: Music Theory (Music & Arts) */}
            {showcaseCourses[2] && (
              <CoursePlate3D
                course={showcaseCourses[2]}
                onClick={() => onOpenPreview(showcaseCourses[2])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '34px',
                    '--rot-y': '-20deg',
                    '--rot-x': '10deg',
                    '--rot-z': '5deg',
                    animationDelay: '-3.1s'
                  } as React.CSSProperties
                }
                className="absolute right-0 sm:right-2 bottom-8 sm:bottom-12 w-[152px] sm:w-[188px] z-30"
              />
            )}

            {/* Upper Mid-Back Accent Book: Cooking (Salt, Fat, Acid, Heat) */}
            {showcaseBooks[3] && (
              <Book3D
                book={showcaseBooks[3]}
                onClick={() => onOpenPreview(showcaseBooks[3])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '-30px',
                    '--rot-y': '-14deg',
                    '--rot-x': '12deg',
                    '--rot-z': '3deg',
                    animationDelay: '-4.2s'
                  } as React.CSSProperties
                }
                className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-0 w-[96px] aspect-[3/4] z-10 opacity-90"
              />
            )}
          </>
        )}

        {/* === BOOKS-FOCUSED 3D CONSTELLATION (mode === 'book') === */}
        {showBooksFront && (
          <>
            {showcaseBooks[0] && (
              <Book3D
                book={showcaseBooks[0]}
                onClick={() => onOpenPreview(showcaseBooks[0])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '68px',
                    '--rot-y': '-18deg',
                    '--rot-x': '6deg',
                    '--rot-z': '-1deg'
                  } as React.CSSProperties
                }
                className="absolute w-[156px] sm:w-[192px] aspect-[3/4] z-30"
              />
            )}
            {showcaseBooks[1] && (
              <Book3D
                book={showcaseBooks[1]}
                onClick={() => onOpenPreview(showcaseBooks[1])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '18px',
                    '--rot-y': '26deg',
                    '--rot-x': '8deg',
                    '--rot-z': '-9deg',
                    animationDelay: '-1.5s'
                  } as React.CSSProperties
                }
                className="absolute left-0 sm:left-4 top-10 w-[118px] sm:w-[142px] aspect-[3/4] z-20"
              />
            )}
            {showcaseBooks[2] && (
              <Book3D
                book={showcaseBooks[2]}
                onClick={() => onOpenPreview(showcaseBooks[2])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '24px',
                    '--rot-y': '-26deg',
                    '--rot-x': '10deg',
                    '--rot-z': '8deg',
                    animationDelay: '-2.8s'
                  } as React.CSSProperties
                }
                className="absolute right-0 sm:right-3 top-10 w-[122px] sm:w-[146px] aspect-[3/4] z-20"
              />
            )}
            {showcaseBooks[3] && (
              <Book3D
                book={showcaseBooks[3]}
                onClick={() => onOpenPreview(showcaseBooks[3])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '32px',
                    '--rot-y': '18deg',
                    '--rot-x': '8deg',
                    '--rot-z': '5deg',
                    animationDelay: '-0.9s'
                  } as React.CSSProperties
                }
                className="absolute right-2 sm:right-8 bottom-8 w-[108px] sm:w-[126px] aspect-[3/4] z-20"
              />
            )}
            {showcaseBooks[4] && (
              <Book3D
                book={showcaseBooks[4]}
                onClick={() => onOpenPreview(showcaseBooks[4])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '28px',
                    '--rot-y': '-16deg',
                    '--rot-x': '9deg',
                    '--rot-z': '-6deg',
                    animationDelay: '-3.5s'
                  } as React.CSSProperties
                }
                className="absolute left-2 sm:left-8 bottom-8 w-[108px] sm:w-[126px] aspect-[3/4] z-20"
              />
            )}
          </>
        )}

        {/* === COURSES-FOCUSED 3D CONSTELLATION (mode === 'course') === */}
        {showCoursesFront && (
          <>
            {showcaseCourses[4] && (
              <CoursePlate3D
                course={showcaseCourses[4]}
                onClick={() => onOpenPreview(showcaseCourses[4])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '66px',
                    '--rot-y': '-10deg',
                    '--rot-x': '6deg',
                    '--rot-z': '-1deg'
                  } as React.CSSProperties
                }
                className="absolute w-[228px] sm:w-[276px] z-30"
              />
            )}
            {showcaseCourses[0] && (
              <CoursePlate3D
                course={showcaseCourses[0]}
                onClick={() => onOpenPreview(showcaseCourses[0])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '18px',
                    '--rot-y': '20deg',
                    '--rot-x': '10deg',
                    '--rot-z': '-7deg',
                    animationDelay: '-1.6s'
                  } as React.CSSProperties
                }
                className="absolute left-0 sm:left-3 top-6 sm:top-8 w-[160px] sm:w-[196px] z-20"
              />
            )}
            {showcaseCourses[1] && (
              <CoursePlate3D
                course={showcaseCourses[1]}
                onClick={() => onOpenPreview(showcaseCourses[1])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '16px',
                    '--rot-y': '-20deg',
                    '--rot-x': '9deg',
                    '--rot-z': '6deg',
                    animationDelay: '-2.7s'
                  } as React.CSSProperties
                }
                className="absolute right-0 sm:right-2 top-8 sm:top-10 w-[158px] sm:w-[192px] z-20"
              />
            )}
            {showcaseCourses[2] && (
              <CoursePlate3D
                course={showcaseCourses[2]}
                onClick={() => onOpenPreview(showcaseCourses[2])}
                animClass="animate-book-orbit-a"
                style={
                  {
                    '--z-depth': '30px',
                    '--rot-y': '15deg',
                    '--rot-x': '7deg',
                    '--rot-z': '4deg',
                    animationDelay: '-0.7s'
                  } as React.CSSProperties
                }
                className="absolute left-1 sm:left-6 bottom-8 sm:bottom-10 w-[156px] sm:w-[190px] z-20"
              />
            )}
            {showcaseCourses[3] && (
              <CoursePlate3D
                course={showcaseCourses[3]}
                onClick={() => onOpenPreview(showcaseCourses[3])}
                animClass="animate-book-orbit-b"
                style={
                  {
                    '--z-depth': '28px',
                    '--rot-y': '-16deg',
                    '--rot-x': '8deg',
                    '--rot-z': '-5deg',
                    animationDelay: '-3.4s'
                  } as React.CSSProperties
                }
                className="absolute right-1 sm:right-6 bottom-8 sm:bottom-10 w-[156px] sm:w-[190px] z-20"
              />
            )}
          </>
        )}
      </div>

      {/* Subtle clean editorial caption beneath the 3D constellation */}
      <p className="pointer-events-none absolute -bottom-1 sm:bottom-1 inset-x-0 text-center text-[11px] text-[#9DA4BE] tracking-wide">
        {mode === 'course'
          ? 'Programming · Wellness · Languages · Music · Finance'
          : mode === 'book'
            ? 'Fiction · Science · Biography · Cooking · Design'
            : 'Fiction · Science · Biography · Languages · Music · Wellness · Code'}
      </p>
    </div>
  );
};
