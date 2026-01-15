'use client'
import React, { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';

const Flashcard = ({ front, back, flipped, onClick, frontColor, backColor }) => {
  const { transform, opacity } = useSpring({
    opacity: flipped ? 1 : 0,
    transform: `perspective(900px) rotateY(${flipped ? 180 : 0}deg)`,
    config: { mass: 9, tension: 450, friction: 120 },
  });

  const [isHovered, setIsHovered] = useState(false);

  const hoverStyle = useSpring({
    transform: isHovered ? 'translateY(-8px)' : 'translateY(0px)',
    boxShadow: isHovered 
      ? '0 20px 40px rgba(0, 0, 0, 0.15)' 
      : '0 10px 30px rgba(0, 0, 0, 0.1)',
    config: { tension: 300, friction: 20 },
  });

  return (
    <animated.div
      style={hoverStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-64 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative w-full h-full" style={{ perspective: '900px' }}>
        {/* Front of card */}
        <animated.div
          style={{
            opacity: opacity.to(o => 1 - o),
            transform,
            backfaceVisibility: 'hidden',
          }}
          className={`absolute w-full h-full bg-linear-to-br ${frontColor? frontColor: "from-purple-500 to-blue-500"} rounded-xl flex items-center justify-center p-6`}
        >
          <p className="text-white text-xl font-semibold text-center">{front}</p>
        </animated.div>

        {/* Back of card */}
        <animated.div
          style={{
            opacity,
            transform: transform.to(t => `${t} rotateY(180deg)`),
            backfaceVisibility: 'hidden',
          }}
          className={`absolute w-full h-full bg-linear-to-br ${backColor? backColor: "from-green-500 to-teal-500"} rounded-xl flex items-center justify-center p-6`}
        >
          <p className="text-white text-lg text-center">{back}</p>
        </animated.div>
      </div>
    </animated.div>
  );
};

export default Flashcard;