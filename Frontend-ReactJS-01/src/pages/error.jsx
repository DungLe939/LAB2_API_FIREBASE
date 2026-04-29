import '../styles/header.css'
import { Link } from 'react-router-dom'

export default function ErrorPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
                <div className="mb-6">
                    <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
                    <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                        Trang không tồn tại
                    </h2>
                    <p className="text-gray-500 mb-6">
                        Xin lỗi, trang bạn đang tìm kiếm không được tìm thấy.
                    </p>
                </div>
                <Link 
                    to="/" 
                    className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
                >
                    Về trang chủ
                </Link>
            </div>
        </div>
    )
}