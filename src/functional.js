// Product :: { sku :: String, name :: String, price :: Number }

// withVat :: Number -> Number -> Number
const withVat = rate => net => net * (1 + rate / 100);

// priceOf :: ([Product], String) -> Number
const priceOf = (products, sku) => products.find (p => p.sku === sku).price;

const grossPrice = (products, sku) => withVat (21) (priceOf (products, sku));
