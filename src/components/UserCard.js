import React from 'react';
import { Card, Avatar, Button, Tag } from 'antd';
import { 
  EditOutlined, 
  DeleteOutlined, 
  HeartOutlined, 
  HeartFilled,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
} from '@ant-design/icons';

const { Meta } = Card;

const UserCard = ({ user, onEdit, onDelete, onLike, isLiked }) => {
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRandomColor = () => {
    const colors = ['#ff4d4f', '#1890ff', '#52c41a', '#faad14', '#722ed1', '#13c2c2'];
    return colors[user.id % colors.length];
  };

  const handleEdit = () => {
    onEdit(user);
  };

  const handleDelete = () => {
    onDelete(user.id);
  };

  const handleLike = () => {
    onLike(user.id);
  };

  return (
    <Card
      className="user-card"
      cover={
        <div className="card-cover">
          <Avatar
            size={80}
            style={{ 
              backgroundColor: getRandomColor(),
              fontSize: '24px',
              fontWeight: 'bold'
            }}
          >
            {getInitials(user.name)}
          </Avatar>
        </div>
      }
      actions={[
        <Button 
          type={isLiked ? "primary" : "default"} 
          danger={isLiked}
          icon={isLiked ? <HeartFilled /> : <HeartOutlined />}
          onClick={handleLike}
        >
          {isLiked ? 'Liked' : 'Like'}
        </Button>,
        <Button 
          type="default" 
          icon={<EditOutlined />}
          onClick={handleEdit}
        >
          Edit
        </Button>,
        <Button 
          type="default" 
          danger 
          icon={<DeleteOutlined />}
          onClick={handleDelete}
        >
          Delete
        </Button>
      ]}
    >
      <Meta
        title={
          <div className="user-title">
            {user.name}
            <Tag color="blue" style={{ marginLeft: '8px' }}>
              @{user.username.toLowerCase()}
            </Tag>
          </div>
        }
        description={
          <div className="user-info">
            <div className="info-item">
              <MailOutlined />
              <span>{user.email}</span>
            </div>
            <div className="info-item">
              <PhoneOutlined />
              <span>{user.phone}</span>
            </div>
            <div className="info-item">
              <GlobalOutlined />
              <span>{user.website}</span>
            </div>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;