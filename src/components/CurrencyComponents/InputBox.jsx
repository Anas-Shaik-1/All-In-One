import { useId } from "react";

const InputBox = ({
    label,
    inputClassName = "",
    amountClassName = "",
    currencyTypeClassName = "",
    amount,
    onAmountChange,
    currencyTypes = ["usd", "inr"],
    onCurrencyTypeChange,
    selectCurrency = "usd",
    amountDisable = false,
    currencyTypeDisable = false,
}) => {
    const amountId = useId();
    const currencyTypeId = useId();

    return (
        <div
            className={`w-full h-19 rounded  p-2 flex justify-between  ${inputClassName}`}
        >
            {/* input field for currency */}
            <div className="h-full px-1 py-0.5 flex flex-col justify-between">
                <label htmlFor={amountId} className="text-black/50 text-sm">
                    {label}
                </label>
                <input
                    type="number"
                    name="inputCurrency"
                    id={amountId}
                    className={` outline-0   border-black rounded ${amountClassName}`}
                    value={amount}
                    disabled={amountDisable}
                    onChange={(e) =>
                        onAmountChange && onAmountChange(Number(e.target.value))
                    }
                />
            </div>
            {/* input filed for changing the country */}
            <div className="h-full  px-1 py-0.5  flex flex-col justify-between">
                <label
                    className="text-sm text-black/50"
                    htmlFor={currencyTypeId}
                >
                    Currency Type
                </label>
                <select
                    value={selectCurrency}
                    name="currencyType"
                    className={`text-sm bg-gray-200 rounded px-1 py-0.5 w-15 h-6 outline-0 ${currencyTypeClassName}`}
                    onChange={(e) =>
                        onCurrencyTypeChange &&
                        onCurrencyTypeChange(e.target.value)
                    }
                    id={currencyTypeId}
                    disabled={currencyTypeDisable}
                >
                    {currencyTypes.map((currencyType) => (
                        <option
                            key={currencyType}
                            value={currencyType}
                            className="text-sm"
                        >
                            {currencyType.toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default InputBox;
