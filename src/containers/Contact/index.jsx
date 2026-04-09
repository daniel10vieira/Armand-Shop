import React from "react";
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import styled from 'styled-components';

const ContactContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  max-width: 800px;
  width: 100%;
  margin: 60px auto;
  padding: 40px;
  text-align: center;
  flex-grow: 1;

  h2 {
    font-size: 40px;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  p {
    font-size: 16px;
    color: var(--text-secondary);
    line-height: 1.8;
    margin-bottom: 40px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;

    input, textarea {
      padding: 15px;
      border: 1px solid var(--border-color);
      background: transparent;
      font-size: 14px;
      font-family: 'Inter', sans-serif;
      outline: none;

      &:focus {
        border-color: var(--text-primary);
      }
    }

    button {
      padding: 16px;
      background: var(--text-primary);
      color: var(--bg-color);
      border: none;
      text-transform: uppercase;
      letter-spacing: 2px;
      cursor: pointer;
      font-weight: 500;
    }
  }
`;

export default function Contact() {
  return (
    <ContactContainer>
      <Header />
      <Content>
        <h2>Fale Conosco</h2>
        <p>A Lioness é mais que uma marca. Estamos aqui para ajudar com qualquer dúvida sobre nossas modelagens, parcerias e editorial.</p>
        <form onSubmit={e => e.preventDefault()}>
          <input type="text" placeholder="Seu Nome Completo" required />
          <input type="email" placeholder="Endereço de E-mail" required />
          <textarea rows="5" placeholder="Sua Mensagem" required></textarea>
          <button type="submit">Enviar Mensagem</button>
        </form>
      </Content>
      <Footer />
    </ContactContainer>
  );
}
