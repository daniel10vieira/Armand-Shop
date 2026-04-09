import React, { useState, useEffect } from 'react';
import * as C from './styles';

export const Carousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === items.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? items.length - 1 : prevIndex - 1
    );
  };

 useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === items.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPaused, items.length]);
  
  return (
    <C.CarouselContainer
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <C.Arrow $left onClick={prevSlide}>
        &#10094;
      </C.Arrow>

      <C.SlideWrapper currentIndex={currentIndex}>
        {items.map((item, index) => (
          <C.Slide key={index}>
            <img src={item.image} alt={item.name} />
          </C.Slide>
        ))}
      </C.SlideWrapper>

      <C.Arrow $right onClick={nextSlide}>
        &#10095;
      </C.Arrow>
    </C.CarouselContainer>
  );
};