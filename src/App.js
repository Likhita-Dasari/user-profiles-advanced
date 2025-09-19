import React, { useState, useEffect } from 'react';
import { Row, Col, message, Layout } from 'antd';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';
import Loader from './components/Loader';
import axios from 'axios';
import './App.css';

const { Header, Content } = Layout;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [likedUsers, setLikedUsers] = useState(new Set());

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        message.error('Failed to fetch users');
      }
    };

    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalVisible(true);
  };

  const handleSave = (updatedUser) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setIsModalVisible(false);
    setEditingUser(null);
    message.success('User updated successfully');
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingUser(null);
  };

  const handleDelete = (userId) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    message.success('User deleted successfully');
  };

  const handleLike = (userId) => {
    setLikedUsers(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(userId)) {
        newLiked.delete(userId);
        message.info('Removed from favorites');
      } else {
        newLiked.add(userId);
        message.success('Added to favorites');
      }
      return newLiked;
    });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>Error Loading Users</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          <h1>User Profiles</h1>
          <span className="favorites-count">
            {likedUsers.size} {likedUsers.size === 1 ? 'Favorite' : 'Favorites'}
          </span>
        </div>
      </Header>
      
      <Content className="app-content">
        <div className="container">
          <Row gutter={[24, 24]}>
            {users.map(user => (
              <Col 
                key={user.id} 
                xs={24} 
                sm={12} 
                md={8} 
                lg={6}
              >
                <UserCard
                  user={user}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onLike={handleLike}
                  isLiked={likedUsers.has(user.id)}
                />
              </Col>
            ))}
          </Row>
        </div>

        <EditUserModal
          user={editingUser}
          visible={isModalVisible}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </Content>
    </Layout>
  );
}

export default App;