import { useEffect, useState } from "react";

const useCurrencyInfo = (currencyFrom) => {
    const [data, setData] = useState({});
    useEffect(() => {
        const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyFrom}.json`;
        try {
            fetch(url)
                .then((res) => res.json())
                .then((res) => setData(res[currencyFrom]));
        } catch (err) {
            console.log("Fetching data failed", err);
            return null;
        }
    }, [currencyFrom]);
    return data;
};

export default useCurrencyInfo;
