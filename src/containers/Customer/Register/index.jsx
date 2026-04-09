import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { CustomerAuthContext } from '../../../context/CustomerAuthContext';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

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
  max-width: 450px;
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
    gap: 15px;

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
      margin-top: 10px;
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

export default function CustomerRegister() {
  const [formData, setFormData] = useState({ name: '', email: '', birthDate: '', phone: '', password: '' });
  const { registerCustomer, loginCustomer } = useContext(CustomerAuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await registerCustomer(formData);
    if (res.success) {
      // Auto login after success
      await loginCustomer(formData.email, formData.password);
      navigate('/');
    } else {
      alert(res.message);
    }
  };

  return (
    <Container>
      <Header />
      <Content>
        <FormBox>
          <h2>Criar Conta</h2>
          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Nome Completo" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} required/>
            <input type="email" placeholder="Endereço de E-mail" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} required/>
            <input type="date" placeholder="Data de Nascimento" value={formData.birthDate} onChange={e=>setFormData({...formData, birthDate: e.target.value})} required/>
            <input type="tel" placeholder="Telefone" value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} required/>
            <input type="password" placeholder="Senha" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} required/>
            <button type="submit">Cadastrar</button>
          </form>
          <p>Já possui conta? <Link to="/login">Entre por aqui</Link></p>
        </FormBox>
      </Content>
      <Footer />
    </Container>
  );
}
