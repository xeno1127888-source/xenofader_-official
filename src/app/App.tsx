import { useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Particles } from "./components/Particles";
import { useYouTubeStats } from "./hooks/useYouTubeStats";
import { useFadeIn } from "./hooks/useFadeIn";
import {
  Music,
  Instagram,
  Twitter,
  Mail,
  Play,
} from "lucide-react";
import logoImage from "figma:asset/9cd01c72ae92b63c1c4c83ce69501dbbf77f2601.png";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const youtubeStats = useYouTubeStats();

  const heroFade = useFadeIn(100);
  const aboutFade = useFadeIn(100);
  const musicFade = useFadeIn(100);
  const contactFade = useFadeIn(100);

  // ===============================================
  // 🎵 Featured Releases - 新曲が出たらここを編集
  // ===============================================
  // 新曲が出たら、一番古い曲を削除して、新しい曲を追加してください
  // 各曲のSpotifyリンクは、Spotifyで曲を開いて「共有」→「曲のリンクをコピー」から取得できます
  const featuredReleases = [
    {
      title: "Eternity",
      genre: "Melodic House",
      spotifyUrl:
        "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX",
    },
    {
      title: "Anywhere",
      genre: "Electro House",
      spotifyUrl:
        "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX",
    },
    {
      title: "Abyss",
      genre: "Progressive House",
      spotifyUrl:
        "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX",
    },
    {
      title: "Summer Song",
      genre: "Electro House",
      spotifyUrl:
        "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX",
    },
  ];
  // ===============================================

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen bg-black text-white"
      style={{ fontFamily: "Rajdhani, sans-serif" }}
    >
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <ImageWithFallback
          src="https://images.pexels.com/photos/2078076/pexels-photo-2078076.jpeg"
          alt="Background"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Particles */}
      <Particles />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-end">
            <div className="flex gap-10">
              <button
                onClick={() => scrollToSection("home")}
                className="uppercase tracking-[0.15em] hover:text-white/70 transition-colors text-white/90"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="uppercase tracking-[0.15em] hover:text-white/70 transition-colors text-white/90"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                ABOUT
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={
          heroFade.elementRef as React.RefObject<HTMLElement>
        }
        id="home"
        className={`relative z-10 min-h-screen flex items-center justify-center transition-all duration-1000 ${
          heroFade.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center max-w-5xl mx-auto px-6">
          <h1 className="mb-6 flex justify-center">
            <img
              src={logoImage}
              alt="XENO FADER"
              className="w-full max-w-3xl"
              style={{
                filter:
                  "drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))",
              }}
            />
          </h1>
          <p
            className="tracking-[0.2em] text-white/70 mb-2"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            JAPANESE ELECTRO HOUSE ARTIST.
          </p>
          <p
            className="tracking-[0.05em] text-white/50 mb-12 max-w-2xl mx-auto"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "12px",
              fontWeight: 500,
            }}
          >
            label: UXN Label, NoCopyrightWorld, ORIGIN Records
          </p>
          <div className="flex gap-4 justify-center mb-20">
            <button
              onClick={() => scrollToSection("music")}
              className="px-10 py-3 bg-white text-black hover:bg-white/90 transition-all duration-300 tracking-[0.1em] uppercase"
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              LISTEN NOW
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="px-10 py-3 border border-white/50 hover:bg-white hover:text-black transition-all duration-300 tracking-[0.1em] uppercase"
              style={{
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              ABOUT
            </button>
          </div>
          <div className="flex items-center justify-center gap-6">
            {[
              {
                Icon: Instagram,
                label: "Instagram",
                href: "https://www.instagram.com/xenofadermusic",
              },
              {
                Icon: Twitter,
                label: "Twitter",
                href: "https://twitter.com/xenofadermusic",
              },
              {
                Icon: Music,
                label: "Spotify",
                href: "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX?si=4oNF1OBWSQy52z3j8jFrWg",
              },
              {
                Icon: Play,
                label: "YouTube",
                href: "http://www.youtube.com/@XenøFadermusic",
              },
              {
                Icon: Mail,
                label: "Email",
                href: "mailto:xeno1127888@gmail.com",
              },
            ].map(({ Icon, label, href }, index) => (
              <a
                key={index}
                href={href}
                target={
                  href.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-white/50 hover:text-white transition-colors"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={
          aboutFade.elementRef as React.RefObject<HTMLElement>
        }
        id="about"
        className={`relative z-10 min-h-screen flex items-center py-24 transition-all duration-1000 ${
          aboutFade.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <h2
            className="mb-16"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "38px",
              fontWeight: 400,
              letterSpacing: "0.05em",
            }}
          >
            About
          </h2>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <Music className="w-9 h-9 mb-4 text-white/70" />
              <p
                className="text-white mb-1"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "32px",
                  fontWeight: 500,
                }}
              >
                {youtubeStats.videoCount}
              </p>
              <p
                className="text-white/50"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "13px",
                  fontWeight: 400,
                  letterSpacing: "0.05em",
                }}
              >
                RELEASES
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <Music className="w-9 h-9 mb-4 text-white/70" />
              <p
                className="text-white mb-1"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "32px",
                  fontWeight: 500,
                }}
              >
                {youtubeStats.subscribers}
              </p>
              <p
                className="text-white/50"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "13px",
                  fontWeight: 400,
                  letterSpacing: "0.05em",
                }}
              >
                SUBSCRIBERS
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <Music className="w-9 h-9 mb-4 text-white/70" />
              <p
                className="text-white mb-1"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "32px",
                  fontWeight: 500,
                }}
              >
                Featured
              </p>
              <p
                className="text-white/50"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  fontSize: "13px",
                  fontWeight: 400,
                  letterSpacing: "0.05em",
                }}
              >
                PLATFORMS
              </p>
            </div>
          </div>

          {/* Biography */}
          <div
            className="space-y-6 text-white/70"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "1.8",
            }}
          >
            <p>
              Xeno Fader is an 18-year-old Japanese electronic
              music producer and DJ based in Japan. With a
              passion for melodic electronic music, Xeno Fader
              creates captivating soundscapes inspired by the
              works of Alan Walker and K-391.
            </p>
            <p>
              Starting his music journey at a young age, Xeno
              Fader has developed a unique sound that blends
              electro house, progressive house, and melodic
              elements. His tracks have been featured on major
              platforms including Spotify, Apple Music, and
              YouTube Music.
            </p>
            <p>
              With over 381 YouTube subscribers and growing,
              Xeno Fader continues to push the boundaries of
              electronic music production, creating tracks that
              resonate with listeners worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Releases Section */}
      <section
        ref={
          musicFade.elementRef as React.RefObject<HTMLElement>
        }
        id="music"
        className={`relative z-10 py-24 transition-all duration-1000 ${
          musicFade.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <h2
            className="mb-16"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "38px",
              fontWeight: 400,
              letterSpacing: "0.05em",
            }}
          >
            Featured Releases
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredReleases.map((release, index) => (
              <a
                key={index}
                href={release.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 border border-white/10 p-6 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 block"
              >
                <div className="flex items-center justify-center w-14 h-14 bg-white/10 mb-6">
                  <Music className="w-7 h-7 text-white/70" />
                </div>
                <h3
                  className="text-white mb-2"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontSize: "20px",
                    fontWeight: 500,
                  }}
                >
                  {release.title}
                </h3>
                <p
                  className="text-white/50 mb-1"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                  }}
                >
                  {release.genre}
                </p>
                <span
                  className="text-white/70 hover:text-white transition-colors"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                  }}
                >
                  PLAY &gt;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={
          contactFade.elementRef as React.RefObject<HTMLElement>
        }
        id="contact"
        className={`relative z-10 min-h-screen flex items-center py-24 transition-all duration-1000 ${
          contactFade.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-light tracking-[0.2em] mb-16 text-center">
            CONTACT
          </h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xl text-white/70 tracking-wider mb-12">
              For booking inquiries and collaborations
            </p>
            <a
              href="mailto:xeno1127888@gmail.com"
              className="inline-flex items-center gap-3 text-2xl tracking-widest hover:text-white/70 transition-colors mb-16"
            >
              <Mail className="w-6 h-6" />
              XENO1127888@GMAIL.COM
            </a>
            <div className="flex items-center justify-center gap-8 mt-16">
              {[
                {
                  Icon: Instagram,
                  label: "Instagram",
                  href: "https://www.instagram.com/xenofadermusic",
                },
                {
                  Icon: Twitter,
                  label: "Twitter",
                  href: "https://twitter.com/xenofadermusic",
                },
                {
                  Icon: Music,
                  label: "Spotify",
                  href: "https://open.spotify.com/intl-ja/artist/5bZJ3d1z2rV2n1QDspzwRX?si=4oNF1OBWSQy52z3j8jFrWg",
                },
                {
                  Icon: Play,
                  label: "YouTube",
                  href: "http://www.youtube.com/@XenøFadermusic",
                },
              ].map(({ Icon, label, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-7 h-7" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm tracking-widest text-white/50">
            © 2026 XENO FADER. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}