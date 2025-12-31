import React, { useState } from "react";
import bgImg from "../assets/images/password-generator-project-bg-image.png";
const StrongPasswordGenerator = () => {
    const [length, setLength] = useState(8);
    const [allowNumber, setAllowNumber] = useState(false);
    const [allowCharacter, setAllowCharacter] = useState(false);
    const [password, setPassword] = useState("");
    const [copied, setCopied] = useState(false);
    const generatePassword = () => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

        if (allowCharacter) str += "!@#$%^&*()~`|}{[]?></'";
        if (allowNumber) str += "0123456789";

        for (let i = 0; i < length; i++) {
            pass += str.charAt(Math.floor(Math.random() * str.length));
        }

        setPassword(pass);
    };

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section
            className="min-h-screen bg-cover bg-center flex"
            style={{
                backgroundImage:
                    "url('src/assets/images/password-generator-project-bg-image.png')",
            }}
        >
            <div className="w-130 bg-white/20 backdrop-blur-md border border-white p-4 m-auto rounded-md shadow-2xl">
                <div className="w-full border-2 border-white rounded flex shadow-md">
                    <input
                        type="text"
                        readOnly
                        className="outline-0 text-xl w-full h-full px-3 py-1 text-white `"
                        value={password}
                    />
                    <button
                        // className="bg-blue-200 w-20 cursor-pointer font-semibold"
                        className=" px-3 py-1.5 text-white  bg-[#14536e] hover:bg-[#0d3a4e] rounded-r cursor-pointer drop-shadow-sm  transition duration-50"
                        onClick={copyToClipboard}
                    >
                        Copy
                    </button>
                </div>
                {copied && (
                    <p className="text-white/80 font-semibold text-center mt-2">
                        Password copied!
                    </p>
                )}
                <div className="pt-3 text-white flex justify-around items-center">
                    <div>
                        <input
                            type="range"
                            className="cursor-pointer"
                            name="length"
                            id="length"
                            value={length}
                            min={8}
                            max={50}
                            onChange={(e) => setLength(e.target.value)}
                        />
                        <label htmlFor="length" className="ml-1">
                            Length ({length})
                        </label>
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            className="cursor-pointer"
                            name="numbers"
                            id="numbers"
                            onChange={(e) => {
                                setAllowNumber(e.target.checked);
                            }}
                        />
                        <label htmlFor="numbers" className="ml-1">
                            Numbers
                        </label>
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            className="cursor-pointer"
                            name="characters"
                            id="characters"
                            onClick={(e) => {
                                setAllowCharacter(e.target.checked);
                            }}
                        />
                        <label htmlFor="characters" className="ml-1">
                            Characters
                        </label>
                    </div>
                </div>
                <button
                    onClick={generatePassword}
                    // className="w-full mt-4 cursor-pointer bg-[#1e2939] rounded h-9 font-semibold text-white border"
                    className="w-full py-2 text-center my-2 border mt-4 rounded bg-gray-800  text-white hover:bg-gray-950  cursor-pointer hover:drop-shadow-md transition duration-50"
                >
                    Generate Password
                </button>
            </div>
        </section>
    );
};

export default StrongPasswordGenerator;
