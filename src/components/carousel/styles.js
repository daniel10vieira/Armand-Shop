import styled from 'styled-components';

export const CarouselContainer = styled.div`
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
`;

export const SlideWrapper = styled.div`
  display: flex;
  transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform: ${(props) => `translateX(-${props.currentIndex * 100}%)`};
`;

export const Slide = styled.div`
  min-width: 100%;
  box-sizing: border-box;

  img {
    width: 100%;
    display: block;
    object-fit: cover;
    height: 85vh;

    @media (max-width: 768px) {
      height: 60vh;
    }
  }
`;

export const Arrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(5px);
  color: #1a1a1a;
  border: none;
  padding: 16px;
  cursor: pointer;
  z-index: 10;
  font-size: 18px;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);

  &:hover {
    background: #fff;
    transform: translateY(-50%) scale(1.1);
  }

  ${(props) => (props.$left ? 'left: 20px;' : 'right: 20px;')}
`;