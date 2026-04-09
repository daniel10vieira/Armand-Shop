import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { CustomerAuthContext } from '../../../context/CustomerAuthContext';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { toast } from 'react-toastify';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
`;

const FormBox = styled.div`
  max-width: 400px;
  width: 100%;
  text-align: center;

  h2 {
    font-size: 32px;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 40px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;

    input {
      padding: 14px;
      border: 1px solid var(--border-color);
      font-size: 14px;
      background: transparent;
      outline: none;
      font-family: 'Inter', sans-serif;
      transition: border 0.3s;

      &:focus { border-color: var(--text-primary); }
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

  p {
    margin-top: 20px;
    font-size: 13px;
    color: var(--text-secondary);
    
    a {
      color: var(--text-primary);
      text-decoration: underline;
    }
  }
`;

export default function CustomerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginCustomer } = useContext(CustomerAuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await loginCustomer(email, password);
    if (res.success) {
      navigate('/');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Container>
      <Header />
      <Content>
        <FormBox>
          <h2>Acesse sua conta</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} required/>
            <input type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} required/>
            <button type="submit">Entrar</button>
          </form>
          <p>Não possui conta? <Link to="/cadastro">Cadastre-se aqui</Link></p>
          <p style={{ marginTop: '30px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            <Link to="/admin/login" style={{ color: 'var(--text-secondary)' }}>Acesso Administrativo</Link>
          </p>
        </FormBox>
      </Content>
      <Footer />
    </Container>
  );
}
