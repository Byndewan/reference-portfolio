import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
            <h2 className="text-2xl font-bold mb-8 text-center animate-fade-in">
                Pilih Portfolio Favoritmu
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-transform duration-300 animate-fade-in">
                    <img 
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Preview Modern" 
                    className="w-24 h-24 mb-4 object-cover rounded-full"
                    />
                    <h1 className="text-xl font-semibold mb-4">Contoh Portfolio Modern</h1>
                    <p className="text-gray-600 mb-6">Portfolio dengan style modern dan clean.</p>
                    <Link
                        to="/portfolio"
                        className="btn-primary"
                    >
                        Lihat Portfolio
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-transform duration-300 animate-fade-in">
                    <img 
                    src="https://plus.unsplash.com/premium_photo-1671115541037-07661f591d0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cG9ydGZvbGlvJTIwb3JhbmdlfGVufDB8fDB8fHww" 
                    alt="Preview Modern" 
                    className="w-24 h-24 mb-4 object-cover rounded-full"
                    />
                    <h1 className="text-xl font-semibold mb-4">Contoh Orange Portfolio</h1>
                    <p className="text-gray-600 mb-6">Portfolio dengan nuansa orange energik.</p>
                    <Link
                        to="/orange-portfolio"
                        className="btn-secondary"
                    >
                        Lihat Portfolio
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home
