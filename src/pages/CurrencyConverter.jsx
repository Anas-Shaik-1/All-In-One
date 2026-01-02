import { useState } from "react";
import { InputBox } from "../components/CurrencyComponents/index";
import useCurrencyInfo from "../hooks/CurrencyConverterHooks/useCurrencyInfo";
const CurrencyConverter = () => {
    const [amount, setAmount] = useState(0);
    const [from, setFrom] = useState("usd");
    const [to, setTo] = useState("inr");
    const [convertedAmount, setConvertedAmount] = useState(0);

    const currencyInfo = useCurrencyInfo(from);

    const options = Object.keys(currencyInfo);

    const swap = () => {
        setTo(from);
        setFrom(to);
        setAmount(convertedAmount);
        setConvertedAmount(amount);
        try {
            setConvertedAmount((prev) => Number(prev.toFixed(2)));
        } catch (e) {
            setConvertedAmount(0);
        }
    };
    const convert = () => {
        setConvertedAmount(amount * currencyInfo[to]);
        try {
            setConvertedAmount((prev) => Number(prev.toFixed(2)));
        } catch (e) {
            setConvertedAmount(0);
        }
    };
    return (
        <div
            className="min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{
                backgroundImage:
                    "url('src/assets/images/currency-project-bg-image.png')",
            }}
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    convert();
                }}
            >
                <div className="min-w-70 w-110 p-6 rounded-lg  bg-white/20 backdrop-blur-lg border border-white shadow-xl flex flex-col justify-center items-center opacity-100">
                    <InputBox
                        label="From"
                        amount={amount}
                        onAmountChange={setAmount}
                        currencyTypes={options}
                        onCurrencyTypeChange={setFrom}
                        selectCurrency={from}
                        currencyTypeClassName=" hover:bg-gray-300 cursor-pointer"
                        inputClassName="bg-white drop-shadow-lg"
                        amountClassName="border pl-2 w-20"
                    />
                    <button
                        type="button"
                        className="border-2  border-white/90 px-2 py-0.5 text-white -my-2 z-99 bg-blue-600 hover:bg-blue-700 rounded-md cursor-pointer  drop-shadow-sm  transition duration-50"
                        onClick={swap}
                    >
                        swap
                    </button>
                    <InputBox
                        label="To"
                        amount={convertedAmount}
                        currencyTypes={options}
                        onCurrencyTypeChange={setTo}
                        selectCurrency={to}
                        amountDisable
                        currencyTypeDisable
                        currencyTypeClassName="cursor-not-allowed"
                        inputClassName="opacity-95 bg-white/90"
                        amountClassName="font-semi-bold"
                    />
                    <button
                        type="submit"
                        className="w-full py-2 text-center my-2 border mt-4 rounded bg-gray-800  text-white hover:bg-gray-950  cursor-pointer hover:drop-shadow-md transition duration-50"
                        onClick={convert}
                    >
                        Convert{" "}
                        <span className="font-semibold">
                            {from.toUpperCase()}
                        </span>{" "}
                        to{" "}
                        <span className="font-semibold">
                            {to.toUpperCase()}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CurrencyConverter;
