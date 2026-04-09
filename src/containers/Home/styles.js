import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Hero = styled.section`
  width: 100%;
  min-height: 85vh;
  padding: 140px 20px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  background-color: var(--border-color);

  h2 {
    font-size: 72px;
    font-weight: 500;
    margin-top: 60px;
    margin-bottom: 20px;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 4px;
    z-index: 10;
  }

  p {
    font-size: 16px;
    color: var(--text-secondary);
    margin-bottom: 50px;
    max-width: 600px;
    line-height: 1.6;
    letter-spacing: 1px;
    text-transform: uppercase;
    z-index: 10;
  }

  /* Just a subtle gradient overlay to make it look expensive */
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, rgba(255,255,255,1) 100%);
    pointer-events: none;
    z-index: 1;
  }

  @media (max-width: 768px) {
    min-height: 60vh;
    padding: 100px 20px 40px;
    
    h2 {
      font-size: 36px;
      margin-top: 40px;
    }
    
    p {
      font-size: 14px;
    }
  }
`;

export const Button = styled.button`
  border: 1px solid var(--text-primary);
  background-color: transparent;
  color: var(--text-primary);
  padding: 16px 40px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  z-index: 10;
  transition: all 0.4s ease;

  &:hover {
    background-color: var(--text-primary);
    color: var(--bg-color);
  }
`;

export const Products = styled.section`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 100px 40px;

  h3 {
    font-size: 36px;
    margin-bottom: 60px;
    font-weight: 400;
    text-align: center;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 40px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 30px;
    }
  }

  @media (max-width: 768px) {
    padding: 60px 20px;
    h3 {
      font-size: 28px;
      margin-bottom: 40px;
    }
  }
`;
