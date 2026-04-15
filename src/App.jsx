import { useEffect, useState } from "react";
import { getUsers, createUser, deleteUser, updateUser } from "./services/userService";
import { Button, Card, Input, Layout, List, message, Modal, Space, Typography } from "antd";
import "./app.css";

const { Content, Footer } = Layout;
const { Title, Text } = Typography;

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      message.warning("Ingresa un nombre");
      return;
    }
    setLoading(true);
    await createUser({ name: trimmed });
    setName("");
    await fetchUsers();
    setLoading(false);
    message.success("Usuario agregado");
  };

  const handleDelete = async (id) => {
    setLoading(true);
    await deleteUser(id);
    await fetchUsers();
    setLoading(false);
    message.success("Usuario eliminado");
  };

  const handleEdit = (user, index) => {
    const id = user.id ?? index;
    setEditingId(id);
    setEditName(user.name);
    setIsModalVisible(true);
  };

  const handleUpdate = async () => {
    const trimmed = editName.trim();
    if (!trimmed) {
      message.warning("Ingresa un nombre");
      return;
    }
    setLoading(true);
    await updateUser(editingId, { name: trimmed });
    setIsModalVisible(false);
    setEditingId(null);
    setEditName("");
    await fetchUsers();
    setLoading(false);
    message.success("Usuario actualizado");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditName("");
  };

  return (
    <Layout className="app-layout">
      <Content className="app-content">
        <Card className="app-card" bordered={false}>
          <Title className="app-title">CRUD Usuarios</Title>
          <h1 className="app-subtitle">Agregar Usuario:</h1>

          <Space wrap align="center" className="app-form">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre"
              size="large"
              style={{ minWidth: 280 }}
            />
            <Button type="primary" onClick={handleAdd} loading={loading}>
              Agregar
            </Button>
          </Space>

          <List
            className="app-list"
            loading={loading}
            dataSource={users}
            locale={{ emptyText: "No hay usuarios registrados" }}
            renderItem={(user, index) => (
              <List.Item
                actions={[
                  <Button type="link" key="edit" onClick={() => handleEdit(user, index)}>
                    Editar
                  </Button>,
                  <Button type="link" danger key="delete" onClick={() => handleDelete(user.id ?? index)}>
                    Eliminar
                  </Button>,
                ]}
              >
                <List.Item.Meta title={<Text strong>{user.name}</Text>} />
              </List.Item>
            )}
          />

          <Modal
            title="Editar usuario"
            open={isModalVisible}
            onOk={handleUpdate}
            onCancel={handleCancel}
            okText="Guardar"
            cancelText="Cancelar"
            confirmLoading={loading}
          >
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Nombre"
            />
          </Modal>
        </Card>
      </Content>U
      <Footer className="app-footer">CRUD Fullstack · Andrés Velásquez</Footer>
    </Layout>
  );
}

export default App;
