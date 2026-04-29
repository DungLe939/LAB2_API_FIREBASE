import '../../styles/header.css'

const FooterComponent = () => {
    return (
        <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 text-white py-12 mt-auto">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div className="footer-section">
                        <h3 className="text-xl font-bold mb-6 text-blue-400">Company</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/careers" className="text-gray-300 hover:text-blue-400 transition-all duration-200 flex items-center group">
                                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 group-hover:w-4 transition-all duration-200"></span>
                                    Careers
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3 className="text-xl font-bold mb-6 text-green-400">Support</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/help" className="text-gray-300 hover:text-green-400 transition-all duration-200 flex items-center group">
                                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:w-4 transition-all duration-200"></span>
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="/faq" className="text-gray-300 hover:text-green-400 transition-all duration-200 flex items-center group">
                                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:w-4 transition-all duration-200"></span>
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="/privacy" className="text-gray-300 hover:text-green-400 transition-all duration-200 flex items-center group">
                                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:w-4 transition-all duration-200"></span>
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3 className="text-xl font-bold mb-6 text-purple-400">Follow Us</h3>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" aria-label="Facebook" className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a href="#" aria-label="Twitter" className="w-10 h-10 bg-blue-400 hover:bg-blue-500 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                            </a>
                            <a href="#" aria-label="Instagram" className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.321-1.297C4.198 14.553 3.5 13.297 3.5 11.987s.698-2.566 1.628-3.704C6.001 7.476 7.152 6.986 8.449 6.986s2.448.49 3.321 1.297c.93 1.138 1.628 2.394 1.628 3.704s-.698 2.566-1.628 3.704c-.873.807-2.024 1.297-3.321 1.297z" />
                                </svg>
                            </a>
                        </div>
                        <div className="text-sm text-gray-400">
                            <p className="mb-2">📧 contact@reactapp.com</p>
                            <p>📞 +84 123 456 789</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center mb-4 md:mb-0">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                                <span className="text-white font-bold">R</span>
                            </div>
                            <span className="text-xl font-bold">ReactApp</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            &copy; 2025 ReactApp. All rights reserved. Built with ❤️ and React.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterComponent;