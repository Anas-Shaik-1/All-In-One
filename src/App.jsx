import React from "react";
import { Link, NavLink } from "react-router-dom";

const App = () => {
    const NavLinks = [
        { title: "Bg Color Changer", link: "bg-color-changer" },
        {
            title: "Strong Password Generator",
            link: "strong-password-generator",
        },
        { title: "Currency Converter", link: "currency-converter" },
    ];

    return (
        <div className="bg-[#1d5377] h-full w-full my-0 min-h-screen">
            <header className="w-screen bg-transparent py-3 px-4">
                <div className="max-w-6xl mx-auto py-3 md:px-6 bg-white/20 backdrop-blur-xs rounded gap-3 items-center border border-white/40">
                    <Link
                        to="/"
                        className="tracking-tighter font-bold text-4xl text-gray-200 hover:text-white transition text-center mx-auto block mb-3"
                    >
                        Mini Projects
                    </Link>
                    <div className="px-6 mx-auto block border max-w-[70%] border-white/60 rounded-full relative">
                        <div className="absolute left-2 top-[27.5%]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="white"
                            >
                                <path d="M10 4l-4 4 4 4z" />
                            </svg>
                        </div>
                        <nav
                            id="home-nav"
                            className="flex gap-7 justify-center py-1 flex-nowrap overflow-x-scroll"
                        >
                            {NavLinks.map((navLink) => (
                                <NavLink
                                    to={navLink.link}
                                    className="transition duration-150 text-md text-black/50 font-semibold hover:text-white/70 text-nowrap"
                                >
                                    {navLink.title}
                                </NavLink>
                            ))}
                        </nav>
                        <div className="absolute right-2 top-[27.5%]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="white"
                            >
                                <path d="M6 4l4 4-4 4z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </header>
            <main className="my-3 mx-20 p-4 py-7 rounded bg-white/20 shadow-md text-center h-100 border border-white/20">
                <h1 className="text-2xl text-white font-bold">
                    Collection of projects
                </h1>
                <p className="text-white text-md pt-3 py-1">
                    This is a Project where ill Include All the mini project
                    which ill be make in the future
                </p>
            </main>
            <footer className="w-screen bg-transparent">
                <div className="max-w-6xl mx-auto backdrop-blur-xs">
                    <hr className="text-white/80" />
                    <p className="text-center py-1.5 text-white/80">
                        All Rights Reserved &copy; 2025 - Anas Shaik
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;
