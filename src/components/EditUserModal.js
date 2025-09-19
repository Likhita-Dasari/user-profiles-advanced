import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';

const EditUserModal = ({ user, visible, onSave, onCancel }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible && user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
        company: user.company.name,
        street: user.address.street,
        city: user.address.city,
        zipcode: user.address.zipcode,
      });
    }
  }, [visible, user, form]);

  const handleSave = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      
      const updatedUser = {
        ...user,
        name: values.name,
        email: values.email,
        phone: values.phone,
        website: values.website,
        company: {
          ...user.company,
          name: values.company
        },
        address: {
          ...user.address,
          street: values.street,
          city: values.city,
          zipcode: values.zipcode
        }
      };

      onSave(updatedUser);
    } catch (error) {
      message.error('Please fill all required fields correctly');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Edit User"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Cancel
        </Button>,
        <Button 
          key="save" 
          type="primary" 
          loading={loading}
          onClick={handleSave}
        >
          Save Changes
        </Button>
      ]}
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        className="edit-form"
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please enter name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter email' },
            { type: 'email', message: 'Please enter a valid email' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: 'Please enter phone number' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Website"
          name="website"
          rules={[{ required: true, message: 'Please enter website' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Company"
          name="company"
          rules={[{ required: true, message: 'Please enter company name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Street"
          name="street"
          rules={[{ required: true, message: 'Please enter street address' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="City"
          name="city"
          rules={[{ required: true, message: 'Please enter city' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Zipcode"
          name="zipcode"
          rules={[{ required: true, message: 'Please enter zipcode' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;