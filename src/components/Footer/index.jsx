import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  padding: 80px 40px;
  text-align: center;
  background: var(--bg-color);
  color: var(--text-primary);
  border-top: 1px solid var(--border-color);
  
  h2 {
    font-size: 28px;
    margin-bottom: 20px;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  p {
    font-size: 13px;
    color: var(--text-secondary);
    letter-spacing: 1px;
    margin-top: 40px;
    text-transform: uppercase;
  }

  .links {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 30px;
    
    a {
      font-size: 13px;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: var(--text-primary);
      transition: opacity 0.3s;
      
      &:hover {
        opacity: 0.6;
      }
    }

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 20px;
    }
  }

  @media (max-width: 768px) {
    padding: 40px 20px;
    
    h2 {
      font-size: 22px;
    }
  }
`;

export const Footer = () => {
  return (
    <FooterContainer>
      <h2>Lioness</h2>
      <div className="links">
        <a href="#">Instagram</a>
        <a href="#">TikTok</a>
        <a href="#">Termos de Serviço</a>
        <a href="#">Privacidade</a>
      </div>
      <p>© 2026 Lioness Worldwide. Direitos Reservados.</p>
    </FooterContainer>
  );
};
