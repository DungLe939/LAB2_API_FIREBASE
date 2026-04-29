import { Table, Button, Modal, Space, Popconfirm, message, Input, notification } from 'antd';
import { showUserAPI, updateUserAPI, deleteUserAPI } from '../../services/api';
import { useState, useEffect } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import DrawerComponent from './user.viewDetail';
import '../../styles/header.css'

// Table Show
const UserTable = () => {
    const [dataUsers, setDataUsers] = useState([]); // Fetch data: Users
    const [selectedUser, setSelectedUser] = useState(null); // Selected user: Edit user modal
    const [isModalEdit, setIsModalEdit] = useState(false); // Modal open: Update the user
    const [isDrawerOpen, setIsDrawerOpen] = useState(false); // Drawer: Detail user

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [id, setId] = useState('');

    // Fetch and Update: dataUsers
    const fetchUsers = async () => {
        try {
            const res = await showUserAPI();
            if (res && res.data) {
                setDataUsers(res.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    // Render: dataUsers
    useEffect(() => {
        fetchUsers();
    }, []);

    // Render: Form update
    useEffect(() => {
        if (isModalEdit) {
            setName(selectedUser.name);
            setEmail(selectedUser.email);
            setPhoneNumber(selectedUser.phoneNumber);
            setId(selectedUser._id);
        }
    }, [isModalEdit])

    //Submit: Update data and fetch the user
    const handleSubmitEdit = async ({ _id }) => {
        try {
            const res = await updateUserAPI(_id, { name, email, phoneNumber });
            if (res.data) {
                notification.success({
                    message: "User Update Successfully",
                    description: "The user has been Update successfully!",
                    duration: 3,
                });
            }
        } catch (error) {
            notification.error({
                message: "Failed to update user",
                description: error.response?.data?.message || "Something went wrong",
                duration: 3,
            });
        } finally {
            setName('');
            setEmail('');
            setPhoneNumber('');
            setIsModalEdit(false);
            fetchUsers();
        }
    };

    // Schema: Data column of table of usersData
    const columns = [
        {
            dataIndex: 'avatar',
            key: 'avatar',
            hidden: true,
        },
        {
            title: 'Index',
            render: (text, record, index) => {
                return (
                    <span>
                        {index + 1}
                    </span>
                );
            }
        },
        {
            title: 'ID',
            dataIndex: '_id',
            key: '_id',
            render: (text, record) => {
                return (
                    <a
                        onClick={() => {
                            setSelectedUser(record);
                            setIsDrawerOpen(true);
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >{text}</a>
                );
            }
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            className: 'font-medium text-gray-700'
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            className: 'text-gray-600'
        },
        {
            title: 'Phone Number',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
            className: 'text-gray-600'
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <div className="flex gap-3">

                        {/* Button: Edit the User */}
                        <Button
                            type="link"
                            icon={<EditOutlined />}
                            onClick={() => {
                                setSelectedUser(record);
                                setIsModalEdit(true);
                            }}
                        >
                            Edit
                        </Button>

                        {/* Button: Delete the User */}
                        <Popconfirm
                            title="Delete the user"
                            description="Are you sure to delete this user?"
                            onConfirm={async () => {
                                try {
                                    await deleteUserAPI(record._id);
                                    message.success("User deleted successfully!");
                                    fetchUsers();
                                } catch (error) {
                                    message.error("Delete failed!");
                                }
                            }}
                            okText="Yes"
                            cancelText="No"
                        >

                            <Button
                                type="text"
                                danger
                                icon={<DeleteOutlined />}
                            >
                                Delete
                            </Button>

                        </Popconfirm>

                    </div>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-200">

                {/* Row: Title */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">

                    {/* Div: Left */}
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-1">User Management</h2>
                        <p className="text-gray-500">Manage and organize your users</p>
                    </div>

                </div>

                {/* Table: User */}
                <div className="overflow-auto rounded-lg border border-gray-200 shadow-sm bg-white">
                    <Table
                        columns={columns}
                        dataSource={dataUsers}
                        rowKey={'_id'}
                        bordered={false}
                        pagination={{
                            pageSize: 5,
                            showSizeChanger: true,
                            showQuickJumper: true,
                            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`
                        }}
                        className="min-w-full"
                    />
                </div>

            </div>

            {/* Modal: Update User */}
            <Modal
                title={
                    <div className="flex items-center gap-3 py-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Update the user</h3>
                            <p className="text-sm text-gray-500">You can add update user via this form</p>
                        </div>
                    </div>
                }
                open={isModalEdit}
                onCancel={() => setIsModalEdit(false)}
                onOk={() => handleSubmitEdit(selectedUser)}
                okText='Update User'
                width={700}
                className="top-8"
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700">ID</label>
                            <Input
                                disabled
                                size="large"
                                placeholder="Enter your phone number"
                                className="rounded-lg border-gray-200 focus:border-blue-500 focus:ring-0"
                                value={id}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700">Full Name</label>
                            <Input
                                size="large"
                                placeholder="Enter your full name"
                                className="rounded-lg border-gray-200 focus:border-blue-500 focus:ring-0"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                            <Input
                                size="large"
                                placeholder="Enter your phone number"
                                className="rounded-lg border-gray-200 focus:border-blue-500 focus:ring-0"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700">Email</label>
                            <Input
                                size="large"
                                type="email"
                                placeholder="Enter your email"
                                className="rounded-lg border-gray-200 focus:border-blue-500 focus:ring-0"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </Modal>
            <DrawerComponent
                isDrawerOpen={isDrawerOpen}
                setIsDrawerOpen={setIsDrawerOpen}
                selectedUser={selectedUser}
                setSelectedUser={setSelectedUser}
            />
        </div>
    );
}

export default UserTable;