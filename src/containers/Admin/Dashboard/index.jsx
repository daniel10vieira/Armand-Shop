import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../../context/AuthContext';
import styled from 'styled-components';
import { toast } from 'react-toastify';

const DashboardContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: #1a1a1a;
    letter-spacing: -1px;
  }

  button {
    padding: 10px 20px;
    cursor: pointer;
    background-color: transparent;
    color: #1a1a1a;
    border: 1px solid #e1e1e1;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.2s;

    &:hover {
      background-color: #f1f1f1;
    }
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  border-bottom: 2px solid #f1f1f1;
`;

const Tab = styled.div`
  padding: 10px 20px;
  cursor: pointer;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 13px;
  color: ${({ $active }) => ($active ? '#1a1a1a' : '#aaa')};
  border-bottom: 3px solid ${({ $active }) => ($active ? '#1a1a1a' : 'transparent')};
  margin-bottom: -2px;
  transition: all 0.2s;
  
  &:hover {
    color: #1a1a1a;
  }
`;

const FormCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  margin-bottom: 40px;
  border: 1px solid #f1f1f1;

  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;

    input {
      padding: 12px;
      border: 1px solid #e1e1e1;
      border-radius: 6px;
      font-size: 15px;
      background: #fafafa;
    }
    
    button {
      grid-column: span 2;
      padding: 14px;
      background-color: #1a1a1a;
      color: white; 
      border: none; 
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      margin-top: 10px;
      transition: all 0.2s;

      &:hover {
        background-color: #3b2001;
      }
    }
  }
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  overflow: hidden;
  border: 1px solid #f1f1f1;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th, td {
    padding: 16px 20px;
    text-align: left;
    border-bottom: 1px solid #f1f1f1;
  }

  th {
    background-color: #fafafa;
    color: #888;
    font-weight: 600;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .del-btn {
    background-color: #fff;
    color: #ef4444; 
    border: 1px solid #fca5a5; 
    border-radius: 6px; 
    cursor: pointer; 
    padding: 6px 12px;
    font-weight: 500;
    font-size: 13px;
    transition: all 0.2s;

    &:hover {
      background-color: #ef4444;
      color: white;
    }
  }
`;

export default function AdminDashboard() {
  const { logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    } else {
      fetchProducts();
      fetchCustomers();
    }
  }, [isAuthenticated, navigate]);

  async function fetchProducts() {
    try {
      const resp = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products`);
      setProducts(resp.data);
    } catch {
      toast.error('Erro ao buscar produtos');
    }
  }

  async function fetchCustomers() {
    try {
      const resp = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/customers`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCustomers(resp.data);
    } catch {
      toast.error('Erro ao buscar clientes');
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', newProduct.name);
    formData.append('price', newProduct.price);
    formData.append('description', newProduct.description);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products`, formData, {
        headers: { 
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Produto adicionado ao catálogo');
      setNewProduct({ name: '', price: '', description: '' });
      setImageFile(null);
      // reset file input visually
      document.getElementById('file-upload').value = '';
      fetchProducts();
    } catch {
      toast.error('Erro ao adicionar produto');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      toast.success('Catálogo atualizado (removido)');
      fetchProducts();
    } catch {
      toast.error('Erro ao excluir produto');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <DashboardContainer>
      <Header>
        <h2>Dashboard Gerencial</h2>
        <button onClick={handleLogout}>Sair</button>
      </Header>

      <TabsContainer>
        <Tab $active={activeTab === 'products'} onClick={() => setActiveTab('products')}>Gestão de Roupas</Tab>
        <Tab $active={activeTab === 'customers'} onClick={() => setActiveTab('customers')}>Nossos Clientes</Tab>
      </TabsContainer>
      
      {activeTab === 'products' && (
        <>
          <FormCard>
            <form onSubmit={handleAddProduct}>
              <input placeholder="Nome do Produto" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} required/>
              <input type="number" step="0.01" placeholder="Preço" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required/>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#666', textTransform: 'uppercase' }}>Foto do Produto</label>
                <input id="file-upload" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} style={{ background: 'transparent', padding: '8px 0', border: 'none' }} />
              </div>
              
              <input placeholder="Descrição" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
              <button type="submit">Cadastrar no Sistema</button>
            </form>
          </FormCard>

          <TableContainer>
            <Table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome da Peça</th>
                  <th>Preço</th>
                  <th>Gerenciar</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td style={{ color: '#888' }}>#{p.id}</td>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td>R$ {p.price.toFixed(2)}</td>
                    <td>
                      <button className="del-btn" onClick={() => handleDelete(p.id)}>Remover</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableContainer>
        </>
      )}

      {activeTab === 'customers' && (
        <TableContainer>
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome Completo</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Nascimento</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id}>
                  <td style={{ color: '#888' }}>#{c.id}</td>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.birthDate}</td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan="5" style={{textAlign: 'center'}}>Nenhum cliente cadastrado ainda.</td></tr>
              )}
            </tbody>
          </Table>
        </TableContainer>
      )}
    </DashboardContainer>
  );
}
