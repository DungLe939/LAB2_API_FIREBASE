import { Drawer } from "antd";
import '../../styles/header.css'

const DrawerComponent = ({ isDrawerOpen, setIsDrawerOpen, selectedUser, setSelectedUser }) => {
    if (!selectedUser) return null;
    const { _id, name, email, phoneNumber, avatar } = selectedUser;
    return (
        <>
            <Drawer
                title={<div className="text-lg font-semibold text-gray-800">User Details</div>}
                closable={true}
                onClose={() => {
                    setSelectedUser(null)
                    setIsDrawerOpen(false)
                }}
                open={isDrawerOpen}
                className="p-0"
            >
                <div className="space-y-4 p-6">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500">ID</span>
                        <span className="text-sm font-mono text-gray-900 break-words">{_id}</span>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Name</span>
                        <span className="text-sm text-gray-900">{name}</span>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Email</span>
                        <a className="text-sm text-blue-600 hover:underline" href={`mailto:${email}`}>{email}</a>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Phone</span>
                        <span className="text-sm text-gray-900">{phoneNumber}</span>
                    </div>
                    <div className="flex flex-col items-center align-center">
                        <span className="text-xs text-gray-600">Avatar</span>
                        <img
                            className="w-24 h-24 rounded-full mt-4 mb-4 object-cover border border-gray-300"
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${selectedUser.avatar}`}
                            alt="avatar"
                        />
                    </div>

                </div>
            </Drawer>
        </>
    );
}

export default DrawerComponent;