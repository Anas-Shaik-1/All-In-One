import React, { useState } from "react";

const BgChanger = () => {
    const [color, setColor] = useState("");

    const colors = [
        "Red",
        "Blue",
        "Green",
        "Yellow",
        "Orange",
        "Purple",
        "Pink",
        "Brown",
        "Gray",
        "Black",
        "White",
        "Cyan",
        "Magenta",
        "Lime",
        "Teal",
        "Maroon",
        "Navy",
        "Olive",
        "Silver",
        "Gold",
    ];

    return (
        <div
            className="w-[90vw] h-[90vh] rounded-md border absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-200 transition duration-500 "
            style={{ background: color }}
        >
            {/* color palets */}
            <div className="bottom-0 w-full absolute py-4 flex items-center border-t h-25  px-4 space-x-2 bg-white/50">
                <h1 className="text-3xl px-4 h-full flex items-center justify-center bg-white rounded font-sans font-semibold text-shadow-lg">
                    Colors
                </h1>
                {/* colors */}
                <div
                    className="overflow-x-scroll w-full flex gap-2 p-2 border border-x-0 bg-white shadow"
                    id="colors-bar"
                >
                    {colors.map((col, index) => (
                        <button
                            key={index}
                            style={{ background: col }}
                            className="h-full py-4 px-8 rounded-xl min-w-30 cursor-pointer hover:shadow-shadow-xlg hover:scale-107 active:scale-100 transition focus-visible:ring-2px"
                            onClick={() => setColor(col)}
                        >
                            <span className=" rounded bg-white px-1 text-xs mx-auto text-center">
                                {col}
                            </span>
                        </button>
                    ))}
                </div>
                {/* Gap at end */}
            </div>
        </div>
    );
};

export default BgChanger;
