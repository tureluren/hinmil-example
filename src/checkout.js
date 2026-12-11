// Item :: { name :: String, price :: Number }

// Cart :: () -> Cart
class Cart {
  constructor () { this.items = []; }

  // Cart#items :: [Item]
  // Cart#add :: Cart ~> (String, Number) -> Cart
  add (name, price) { this.items.push ({ name, price }); return this; }

  // Cart#total :: Cart ~> () -> Number
  total () { return this.items.reduce ((sum, item) => sum + item.price, 0); }
}

const cart = new Cart ().add ("Coffee", 3.5).add ("Bagel", "2.80");
const due = cart.total ();
