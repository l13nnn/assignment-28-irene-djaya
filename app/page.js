"use client";

import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Popconfirm } from 'antd';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    setLoading(true);
    const res = await fetch('/api/students');
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  };

  const handleAddStudent = async values => {
    setAddLoading(true);
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        const newStudent = await res.json();
        setStudents(prev => [...prev, newStudent]);
        alert('Student added successfully!');
        form.resetFields();
        setModalOpen(false);
      } else {
        message.error('Failed to add student.');
      }
    } catch (error) {
      message.error('An error occurred while adding the student.');
    } finally {
      setAddLoading(false);
    }
  };

  const handleEditStudent = async values => {
    setEditLoading(true);
    try {
      const res = await fetch(`/api/students/${editingStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        const updatedStudent = await res.json();
        setStudents(prev => prev.map(s => s.id === editingStudent.id ? updatedStudent : s));
        alert('Student updated successfully!');
        form.resetFields();
        setEditModalOpen(false);
        setEditingStudent(null);
      } else {
        message.error('Failed to update student.');
      }
    } catch (error) {
      message.error('An error occurred while updating the student.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteStudent = async id => {
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setStudents(prev => prev.filter(s => s.id !== id));
        alert('Student deleted successfully!');
      } else {
        message.error('Failed to delete student.');
      }
    } catch (error) {
      message.error('An error occurred while deleting the student.');
    } finally {
      setDeleteLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student =>
    student && student.name && student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Input
        placeholder="Search by name"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ marginBottom: 16, width: 300 }}
      />
      <Button type="primary" onClick={() => setModalOpen(true)} style={{ marginBottom: 16, marginLeft: 16 }}>
        Add New Student
      </Button>
      <Table
        dataSource={filteredStudents}
        rowKey="id"
        loading={loading}
        columns={[
          { title: 'ID', dataIndex: 'id' },
          { title: 'NIS', dataIndex: 'nis' },
          { title: 'Name', dataIndex: 'name' },
          { title: 'Major', dataIndex: 'major' },
          {
            title: 'Actions',
            render: (text, record) => (
              <>
                <Button
                  type="link"
                  onClick={() => {
                    setEditingStudent(record);
                    form.setFieldsValue(record);
                    setEditModalOpen(true);
                  }}
                  style={{ marginRight: 8 }}
                >
                  Edit
                </Button>
                <Popconfirm
                  title="Are you sure to delete this student?"
                  onConfirm={() => handleDeleteStudent(record.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button type="link" danger loading={deleteLoading}>
                    Delete
                  </Button>
                </Popconfirm>
              </>
            ),
          },
        ]}
      />
      <Modal
        title="Add New Student"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAddStudent}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="nis" label="NIS" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="major" label="Major" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={addLoading}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title="Edit Student"
        open={editModalOpen}
        onCancel={() => {
          setEditModalOpen(false);
          setEditingStudent(null);
          form.resetFields();
        }}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditStudent}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="nis" label="NIS" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="major" label="Major" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={editLoading}>
              Update
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}