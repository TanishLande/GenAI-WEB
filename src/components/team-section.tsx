'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio?: string;
  linkedin?: string;
  github?: string;
}

const teams: Record<string, TeamMember[]> = {
  'President & Vice President': [
    {
      id: 1,
      name: 'Sufia Sayyed',
      role: 'President',
      image: '/president.jpg',
      bio: 'Leading NEXTGenAI to foster innovation and collaboration.',
      linkedin: 'https://linkedin.com/in/sufia-sayyed',
      github: 'https://github.com/sufia-sayyed',
    },
    {
      id: 2,
      name: 'Swapnil Birajdar',
      role: 'Vice President',
      image: '/swapnil_birajdar.jpg',
      bio: 'Passionate about building AI-first communities.',
      linkedin: 'https://linkedin.com/in/swapnil-birajdar',
      github: 'https://github.com/swapnil-birajdar',
    },
  ],
  'Technical Team': [
    {
      id: 3,
      name: 'Arham Boonlia',
      role: 'Head',
      image: '/arham_boonlia.png',
      bio: 'Head of Technical—loves ML, bots, and shipping cool stuff.',
      linkedin: 'https://linkedin.com/in/arham-boonlia',
      github: 'https://github.com/arham-boonlia',
    },
    {
      id: 4,
      name: 'Priyal Khunia',
      role: 'Member',
      image: '/priyal_khunia.png',
      linkedin: 'https://linkedin.com/in/priyal-khunia',
      github: 'https://github.com/priyal-khunia',
    },
    {
      id: 5,
      name: 'Tanish',
      role: 'Member',
      image: '/tanish.jpg',
      linkedin: 'https://linkedin.com/in/tanish',
      github: 'https://github.com/tanish',
    },
    {
      id: 6,
      name: 'Kriya Khuniya',
      role: 'Member',
      image: '/kriya_khuniya.png',
      linkedin: 'https://linkedin.com/in/kriya-khuniya',
      github: 'https://github.com/kriya-khuniya',
    },
    {
      id: 7,
      name: 'Rohit Sharma',
      role: 'Member',
      image: '/rohit_sharma.png',
      linkedin: 'https://linkedin.com/in/rohit-sharma',
      github: 'https://github.com/rohit-sharma',
    },
  ],
  'Social Media Team': [
    {
      id: 8,
      name: 'Shubh Mali',
      role: 'Head',
      image: '/shubh_mali.png',
      linkedin: 'https://linkedin.com/in/shubh-mali',
      github: 'https://github.com/shubh-mali',
    },
    {
      id: 9,
      name: 'Aaroh Dharmadhikari',
      role: 'Member',
      image: '/aaroh_dharmadhikari.jpg',
      linkedin: 'https://linkedin.com/in/aaroh-dharmadhikari',
      github: 'https://github.com/aaroh-dharmadhikari',
    },
    {
      id: 10,
      name: 'Manali Maniyar',
      role: 'Member',
      image: '/manali_maniyar.jpg',
      linkedin: 'https://linkedin.com/in/manali-maniyar',
      github: 'https://github.com/manali-maniyar',
    },
    {
      id: 11,
      name: 'Ayan Kundlik',
      role: 'Member',
      image: '/ayan_kundlik.jpg',
      linkedin: 'https://linkedin.com/in/ayan-kundlik',
      github: 'https://github.com/ayan-kundlik',
    },
    {
      id: 12,
      name: 'Samruddi Lonkar',
      role: 'Member',
      image: '/samruddi_lonkar.png',
      linkedin: 'https://linkedin.com/in/samruddi-lonkar',
      github: 'https://github.com/samruddi-lonkar',
    },
  ],
  'Event Management Team': [
    {
      id: 13,
      name: 'Aditya Patil',
      role: 'Head',
      image: '/aditya_patil.png',
      linkedin: 'https://linkedin.com/in/aditya-patil',
      github: 'https://github.com/aditya-patil',
    },
    {
      id: 14,
      name: 'Saiprasad Patil',
      role: 'Member',
      image: '/saiprasad_patil.png',
      linkedin: 'https://linkedin.com/in/saiprasad-patil',
      github: 'https://github.com/saiprasad-patil',
    },
    {
      id: 15,
      name: 'Rajeshwari Nagare',
      role: 'Member',
      image: '/rajeshwari_nagare.png',
      linkedin: 'https://linkedin.com/in/rajeshwari-nagare',
      github: 'https://github.com/rajeshwari-nagare',
    },
    {
      id: 16,
      name: 'Ahmed Sayyed',
      role: 'Member',
      image: '/ahmed_sayyed.png',
      linkedin: 'https://linkedin.com/in/ahmed-sayyed',
      github: 'https://github.com/ahmed-sayyed',
    },
    {
      id: 17,
      name: 'Shreyansh Pokharna',
      role: 'Member',
      image: '/shreyansh_pokharna.png',
      linkedin: 'https://linkedin.com/in/shreyansh-pokharna',
      github: 'https://github.com/shreyansh-pokharna',
    },
    {
      id: 18,
      name: 'Pranav Sharma',
      role: 'Member',
      image: '/pranav_sharma.jpg',
      linkedin: 'https://linkedin.com/in/pranav-sharma',
      github: 'https://github.com/pranav-sharma',
    },
    {
      id: 19,
      name: 'Prarthana Dhage',
      role: 'Member',
      image: '/prarthana_dhage.jpg',
      linkedin: 'https://linkedin.com/in/prarthana-dhage',
      github: 'https://github.com/prarthana-dhage',
    },
  ],
  'Public Relations (PR) Team': [
    {
      id: 20,
      name: 'Justin Bardeskar',
      role: 'Head',
      image: '/justin_bardeskar.png',
      linkedin: 'https://linkedin.com/in/justin-bardeskar',
      github: 'https://github.com/justin-bardeskar',
    },
    {
      id: 21,
      name: 'Sarthak Pardeshi',
      role: 'Member',
      image: '/sarthak_pardeshi.png',
      linkedin: 'https://linkedin.com/in/sarthak-pardeshi',
      github: 'https://github.com/sarthak-pardeshi',
    },
  ],
  'Finance Team': [
    {
      id: 22,
      name: 'Ashish Purohit',
      role: 'Head',
      image: '/ashish_purohit.png',
      linkedin: 'https://linkedin.com/in/ashish-purohit',
      github: 'https://github.com/ashish-purohit',
    },
    {
      id: 23,
      name: 'Abhay Wagh',
      role: 'Member',
      image: '/abhay_wagh.png',
      linkedin: 'https://linkedin.com/in/abhay-wagh',
      github: 'https://github.com/abhay-wagh',
    },
  ],
};

// Infinite Moving Cards Component
const InfiniteMovingCards = ({
  items,
  direction = 'left',
  speed = 'normal',
  pauseOnHover = true,
}: {
  items: TeamMember[];
  direction?: 'left' | 'right';
  speed?: 'fast' | 'normal' | 'slow';
  pauseOnHover?: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });
      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        '--animation-direction',
        direction === 'left' ? 'forwards' : 'reverse'
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      const durations = { fast: '20s', normal: '30s', slow: '50s' };
      containerRef.current.style.setProperty('--animation-duration', durations[speed]);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative z-20 max-w-7xl mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]"
      style={
        {
          '--animation-direction': 'forwards',
          '--animation-duration': '30s',
        } as React.CSSProperties
      }
    >
      <style jsx>{`
        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 0.75rem));
          }
        }
        .animate-scroll {
          animation: scroll var(--animation-duration) var(--animation-direction) linear infinite;
          will-change: transform;
        }
        .card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: linear-gradient(145deg, #1e1e1e, #2a2a2a);
          border: 1px solid rgba(255, 215, 0, 0.2);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
        .card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.4), 0 0 15px rgba(255, 215, 0, 0.3);
          border-color: rgba(255, 215, 0, 0.5);
        }
        .image-container {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          z-index: 1;
        }
        .card:hover .image-container {
          transform: scale(1.15);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        }
        .card-content {
          opacity: 1;
          transition: opacity 0.3s ease;
        }
        .card:hover .card-content {
          opacity: 1;
        }
        .social-links a {
          position: relative;
          overflow: hidden;
        }
        .social-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: #ffd700;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        .social-links a:hover::after {
          transform: translateX(0);
        }
      `}</style>
      <ul
        ref={scrollerRef}
        className={`flex min-w-full shrink-0 gap-8 py-8 w-max flex-nowrap ${
          start ? 'animate-scroll' : ''
        } ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
      >
        {items.map((item, idx) => (
          <li
            key={`${item.id}-${idx}`}
            className="card relative w-[340px] max-w-full rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col items-center text-center p-8 relative">
              <div className="image-container relative w-32 h-32 mb-6 rounded-full overflow-hidden border-3 border-yellow-400/40">
                <Image
                  src={item.image}
                  alt={`${item.name}, ${item.role} at NEXTGenAI`}
                  fill
                  className="object-cover"
                  sizes="128px"
                  quality={95}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://dummyimage.com/128x128/222/fff.png&text=${encodeURIComponent(
                      item.name.split(' ')[0]
                    )}`;
                  }}
                />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2 tracking-tight">{item.name}</h3>
              <p className="text-yellow-400 text-base font-semibold mb-4">{item.role}</p>
              {item.bio && (
                <p className="text-gray-200 text-sm leading-relaxed mb-6 line-clamp-3">{item.bio}</p>
              )}
              <div className="flex gap-4 social-links">
                {item.linkedin && (
                  <a
                    href={item.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold px-5 py-2 rounded-full bg-gray-800/40 hover:bg-gray-700/60 transition-all duration-300"
                  >
                    LinkedIn
                  </a>
                )}
                {item.github && (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold px-5 py-2 rounded-full bg-gray-800/40 hover:bg-gray-700/60 transition-all duration-300"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Regular Team Card Component
export const TeamCard = ({ member, onClick }: { member: TeamMember; onClick: (member: TeamMember) => void }) => (
  <div
    className="relative w-full max-w-[340px] mx-auto rounded-2xl overflow-hidden border border-yellow-400/20 bg-linear-gradient(145deg, #1e1e1e, #2a2a2a) shadow-lg hover:shadow-2xl transition-all duration-300 hover:translate-y-[-10px] hover:scale-[1.02] cursor-pointer"
    onClick={() => onClick(member)}
  >
    <div className="flex flex-col items-center text-center p-8 relative">
      <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-3 border-yellow-400/40 transition-transform duration-300 group-hover:scale-115 shadow-md">
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role} at NEXTGenAI`}
          fill
          sizes="(max-width: 640px) 340px, 340px"
          className="object-cover transition-transform duration-300 group-hover:scale-115"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F9PQAIrwN3Y7UcEQAAAABJRU5ErkJggg=="
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://dummyimage.com/340x340/222/fff.png&text=${encodeURIComponent(member.name)}`;
          }}
        />
      </div>
      <h3 className="text-2xl font-extrabold text-white mb-2 tracking-tight">{member.name}</h3>
      <p className="text-yellow-400 text-base font-semibold mb-4">{member.role}</p>
      {member.bio && (
        <p className="text-gray-200 text-sm leading-relaxed mb-6 line-clamp-3">{member.bio}</p>
      )}
      <div className="flex gap-4 social-links">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold px-5 py-2 rounded-full bg-gray-800/40 hover:bg-gray-700/60 transition-all duration-300"
          >
            LinkedIn
          </a>
        )}
        {member.github && (
          <a
            href={member.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold px-5 py-2 rounded-full bg-gray-800/40 hover:bg-gray-700/60 transition-all duration-300"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  </div>
);

// Team Section Component
export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ">
      {Object.entries(teams).map(([category, members]) => (
        <div key={category} className="mb-24 last:mb-0">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-yellow-400 mb-12 text-center tracking-tight drop-shadow-md">
            {category}
          </h2>
          {members.length > 2 ? (
            <InfiniteMovingCards items={members} direction="left" speed="normal" pauseOnHover={true} />
          ) : (
            <div className="flex justify-center gap-10 flex-wrap">
              {members.map((member) => (
                <TeamCard key={member.id} member={member} onClick={setSelectedMember} />
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Modal for member details */}
      {selectedMember && (
        <div
          className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-2xl max-w-lg w-full text-white border border-yellow-400/30 shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-3 border-yellow-400/50 shadow-lg">
                <Image
                  src={selectedMember.image}
                  alt={`${selectedMember.name}, ${selectedMember.role} at NEXTGenAI`}
                  fill
                  className="object-cover"
                  sizes="96px"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F9PQAIrwN3Y7UcEQAAAABJRU5ErkJggg=="
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://dummyimage.com/96x96/222/fff.png&text=${encodeURIComponent(
                      selectedMember.name.split(' ')[0]
                    )}`;
                  }}
                />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-white tracking-tight">{selectedMember.name}</h3>
                <p className="text-yellow-400 text-base font-semibold">{selectedMember.role}</p>
              </div>
            </div>
            {selectedMember.bio && (
              <p className="text-gray-200 text-base leading-relaxed mb-6">{selectedMember.bio}</p>
            )}
            <div className="flex gap-4 mb-6 social-links">
              {selectedMember.linkedin && (
                <a
                  href={selectedMember.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 text-sm font-semibold text-yellow-400 bg-gray-800/40 rounded-full hover:bg-gray-700/60 hover:text-yellow-300 transition-all duration-300 text-center"
                >
                  LinkedIn
                </a>
              )}
              {selectedMember.github && (
                <a
                  href={selectedMember.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 text-sm font-semibold text-yellow-400 bg-gray-800/40 rounded-full hover:bg-gray-700/60 hover:text-yellow-300 transition-all duration-300 text-center"
                >
                  GitHub
                </a>
              )}
            </div>
            <button
              className="w-full py-3 text-sm font-semibold text-white bg-yellow-400 rounded-full hover:bg-yellow-300 transition-all duration-300"
              onClick={() => setSelectedMember(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}