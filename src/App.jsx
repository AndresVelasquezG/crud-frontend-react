import { useEffect, useState } from "react";
import { getUsers, createUser, deleteUser, updateUser } from "./services/userService";
import { Avatar, Button, ConfigProvider, Input, List, message, Modal, Space, Typography } from "antd";
import { DeleteOutlined, EditOutlined, UserAddOutlined, UserOutlined } from "@ant-design/icons";
import "./app.css";

const { Title, Text } = Typography;

const AVATAR_COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

function getAvatarColor(name) {
  const code = name?.charCodeAt(0) ?? 0;
  return AVATAR_COLORS[code % AVATAR_COLORS.length];
}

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
    if (!trimmed) { message.warning("Ingresa un nombre"); return; }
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
    if (!trimmed) { message.warning("Ingresa un nombre"); return; }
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
    setIsModalVisible(false);
    setEditingId(null);
    setEditName("");
  };

  const onKeyDown = (e, action) => {
    if (e.key === "Enter") action();
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#6366f1",
          borderRadius: 10,
          fontFamily: "Inter, system-ui, sans-serif",
        },
      }}
    >
      <div className="app-root">
        <main className="app-main">
          <div className="app-card">
            <header className="app-header">
              <div className="app-header-icon">
                <UserOutlined />
              </div>
              <div>
                <Title level={3} className="app-title">Gestión de Usuarios</Title>
                <Text className="app-subtitle">
                  {users.length} usuario{users.length !== 1 ? "s" : ""} registrado{users.length !== 1 ? "s" : ""}
                </Text>
              </div>
            </header>

            <div className="app-form">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => onKeyDown(e, handleAdd)}
                placeholder="Nombre del usuario"
                size="large"
                className="app-input"
              />
              <Button
                type="primary"
                size="large"
                icon={<UserAddOutlined />}
                onClick={handleAdd}
                loading={loading}
                className="app-add-btn"
              >
                Agregar
              </Button>
            </div>

            {users.length > 0 ? (
              <List
                className="app-list"
                loading={loading}
                dataSource={users}
                renderItem={(user, index) => (
                  <List.Item className="app-list-item">
                    <div className="app-list-item-inner">
                      <Avatar
                        style={{ backgroundColor: getAvatarColor(user.name), flexShrink: 0 }}
                        size={40}
                      >
                        {user.name?.charAt(0).toUpperCase()}
                      </Avatar>
                      <Text className="app-user-name">{user.name}</Text>
                      <div className="app-actions">
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          onClick={() => handleEdit(user, index)}
                          className="app-btn-edit"
                          title="Editar"
                        />
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => handleDelete(user.id ?? index)}
                          className="app-btn-delete"
                          title="Eliminar"
                        />
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              !loading && (
                <div className="app-empty">
                  <UserOutlined className="app-empty-icon" />
                  <Text className="app-empty-text">No hay usuarios registrados</Text>
                </div>
              )
            )}
          </div>

          <footer className="app-footer">CRUD Fullstack · Andrés Velásquez</footer>
        </main>
      </div>

      <Modal
        title={
          <Space>
            <EditOutlined style={{ color: "#6366f1" }} />
            <span>Editar usuario</span>
          </Space>
        }
        open={isModalVisible}
        onOk={handleUpdate}
        onCancel={handleCancel}
        okText="Guardar cambios"
        cancelText="Cancelar"
        confirmLoading={loading}
        centered
      >
        <Input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onKeyDown={(e) => onKeyDown(e, handleUpdate)}
          placeholder="Nombre del usuario"
          size="large"
          style={{ marginTop: 16 }}
          autoFocus
        />
      </Modal>
    </ConfigProvider>
  );
}

export default App;
