import React, { useState, useRef, useEffect } from 'react';

const Projects = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const videoRefs = useRef([]);
  const containerRef = useRef(null);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const projects = [
    {
      videoUrl: 'https://res.cloudinary.com/dnrzkxmlb/video/upload/v1764493444/z7oh2fxzwcnrmzyhn2in.mp4',
    },
    {
      videoUrl: 'https://res.cloudinary.com/dnrzkxmlb/video/upload/v1764493444/wk2zbqzu3alslapn5ah6.mp4',
    },
    {
      videoUrl: 'https://res.cloudinary.com/dnrzkxmlb/video/upload/v1764493438/vgby2cgakr9vatknaaxs.mp4',
    },
    {
      videoUrl: 'https://res.cloudinary.com/dnrzkxmlb/video/upload/v1764493436/muv3nq4bsziucnyenq2t.mp4',
    },
    {
      videoUrl: 'https://res.cloudinary.com/dnrzkxmlb/video/upload/v1764605306/rppvehis2frs0rvz1szj.mp4',
    }

  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const currentIndex = Math.round(scrollTop / containerHeight);

      if (currentIndex !== activeVideoIndex) {
        setActiveVideoIndex(currentIndex);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeVideoIndex]);

  useEffect(() => {
    // Play only the active video, pause all others
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === activeVideoIndex) {
          video.play().catch(err => console.log('Play error:', err));
        } else {
          video.pause();
        }
      }
    });
  }, [activeVideoIndex]);

  const toolLogos = [
    { name: 'Premiere Pro', url: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg', className: 'pr' },
    { name: 'After Effects', url: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg', className: 'ae' },
    { name: 'Photoshop', url: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg', className: 'ps' },
    { name: 'Illustrator', url: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg', className: 'ai' },
    { name: 'CapCut', url: 'https://static.vecteezy.com/system/resources/previews/013/948/546/non_2x/capcut-logo-on-transparent-white-background-free-vector.jpg', className: 'capcut' },
    { name: 'Canva', url: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/canva-icon.png', className: 'canva' },
    { name: 'Filmora', url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAhFBMVEUqOURkyan///8qOEMkLzgnNT8nND0mMjwqOkUiLTYmMTw/cGlo0a9mzq1YrJQkJzomLDwAHy9gv6IZLDmUmZ04X11bZGvb3N7n6OkSKDYiMz8nMD7t7u5QWmKKkJQmLD0sQEhTXGQAIC+1uLt3foRHUlo+SlNqcXikqKwAFymAhoseLju1huA3AAAE6klEQVR4nO3dDW/aMBAGYDdugLF1a0bXrClhLVu7rvn//28JgRLIB4l99vlO90qTGNKmPLqQV9iuqqIq6eZFK17RL5t0Z1Pln3WeFNyAJbFI8nUtTJMM+2ocJUvSSrhO+M3vEJ2sS2HOdYJVsjxSaYJ9FU6TpGpTYF+E0xQbxa4mTqNzxRuo2PskEolEIpFIJBKJRCKRSCQSiSSQZA/MF2RX9+mWNXF1X22/MiZWQNbEGsiYeACyJR6BTIlNIEviKZAh8RzIjtgGMiN2AVkRu4GMiH1ANsR+IBPiEJAFcRjIgHgJSJ54GUicOAZImjgOSJg4FkiWOB5IlDgFSJI4DUiQOBVIjjgdSIxoAiRFNAMSIpoCyRDNgUSINkASRDsgAaItMHiiPTBwIgQwaGIGAiyJq1CJ258wwug91B9i1Q8wxLsttqQ3MQjxrv4p3TDvVAjiHvj49IiM6Y49cQ+8/fzlB0/iEXh1w5LYAF6xJJ4AORLPgPyILSA3YgeQF3EP/HUC5ETsnCAnYi+QC3EAyIM4CORAvACkT7wIpE4cAaRNHAWkTBwJpEscDaRKnACkSZwEpEicCKRHnAykRjQA0iIaASkRDYEhE9cwwHCJ2QIIGC5xdQcEDJaoEyhgsMSH31DAUInZHzBgoMTsBQ4YJlEvAIFBEuNXSGCIxOwvKDBA4uoNFhge8R80MDRi9v4GDayIS2TWMXrx/rB7AQm8uvl6i+w6Rr/WR7mAgd+QWc3UZ5yggcGdnBKgAAWIG/bA82Mk7IDsJyhAAQoQN/IUFaAAcSNAAQoQNwIUoACNEy8A/pOQgeoTADFooLq2J4YNVNfWxMCBpdCSGDqwEloRgwfuhBbE8IFqaUUkAFRLGyIFoJpbEEkA1dycSAOolsZEIsDyLjUkLokAq8+hGVE/fb+hACw/h6ZT1BqK6Pb74HxmPkUgouMvvLN5HTyi62/0s1k5Rcwb1fmSxWyGO0X3azKzuCYiTdHDolMcx7sbFedx42NVrQRWxCXKFL0sG8Yx3hT9rIvWQJQpelr4rWeIMUVfK9tx3Jyix9LwtnQfx80p+rtR/e1N6LgxRX/V73Hz5SCMvVa/z92lD6HP0vC6faa1/yn63R9sCH1N0fMGqN6l+bhxXf2+d3hPhD6q3/sWttbtKbosDf979GdC19WPcAhBa59TxDhl0RK6LA2UYyRtobvSQDono71NEesgUIfQzRQRTzrpNtJB9WMe5eoQwlc/9lm1ninClQY2sPdxA1X9qLfoxxU5nCLqBPuFcKWBe4sOCKFKA/kzWIqOrzqnaFsa2A+ZQSHEFLGBe1fzNXD1YwMvCa2r/+kR+1D6QXT21/YUTUvDyVVPyUWhbfWj5yhqvQFU/dgZIbStfuSMEdqWBm6az8/2W0DVj5pxQspT1KdpvwlT/YgZK7Stfrzo87TfJ14a44VUq78lZDfFKUKa1T9JSLI0OoTMpjhRSHCKnULNqfonC8lVf5+QT2kYCIlVf7+QyxSNhKRKw0xIqTSGhDy+9ZsK6UxxWKgZVL+5kEb1a5XHI43wC/4+onO1KcyFBKq/2Kg0uSikXP1JqqLnzEIYevVneaSi9dbikxh4aehkXQqjdGs/xTBLI0vSqBJG6+ekuDTH/b8hNEVdJHn129/U7ncWpZt87Bib7wxUP66uus58k+5s/wGdprtDJpYwkAAAAABJRU5ErkJggg==', className: 'filmora' },
    { name: 'Blender', url: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Blender_logo_no_text.svg', className: 'blender' }
  ];

  return (
    <section id="portfolio" className=" relative overflow-hidden bg-[#0a0a0f]">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>
      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
          Featured Projects
        </h2>
        <p className="text-gray-400 text-lg">Swipe through my latest work</p>
      </div>

      {/* Tools Background */}
      <div className="tools-background">
        {toolLogos.map((tool, index) => (
          <img
            key={index}
            src={tool.url}
            alt={tool.name}
            className={`tool-item ${tool.className}`}
          />
        ))}
      </div>

      {/* Phone Frame */}
      <div className="flex justify-center relative z-10">
        <div className="phone-frame relative">
          <div className="phone-notch"></div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 pointer-events-none z-20 bg-gradient-to-b from-black/20 via-transparent to-black/40 rounded-[2.5rem]"></div>

          <div className="reels-container" ref={containerRef}>
            {projects.map((project, index) => (
              <div key={index} className="reel-item">
                <div className="reel-content" onClick={toggleMute}>
                  {/* Video Only */}
                  <video
                    ref={el => videoRefs.current[index] = el}
                    className="reel-video"
                    src={project.videoUrl}
                    loop
                    muted={isMuted}
                    playsInline
                  />

                  {/* Mute/Unmute Indicator */}
                  <div className="mute-indicator">
                    {isMuted ? (
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
