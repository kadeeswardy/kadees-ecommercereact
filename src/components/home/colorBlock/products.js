import {
  bestSellerOne,
  bestSellerTwo,
  bestSellerThree,
  bestSellerFour,
  newArrOne,
  newArrTwo,
  newArrThree,
  newArrFour,
  spfOne,
  spfTwo,
  spfThree,
  spfFour,
} from "../../../assets/images";

// Add `material` to a product to show its stamp on the card.
const product = (_id, img, productName, price, color, badge = false) => ({
  _id,
  img,
  productName,
  price,
  color,
  badge,
});

export const heroProduct = product("1103", spfThree, "Headphones", "25.00", "Mixed", true);

export const newArrivals = [
  product("100001", newArrOne, "Round Table Clock", "44.00", "Black", true),
  product("100002", newArrTwo, "Smart Watch", "250.00", "Black", true),
  product("100003", newArrThree, "Cloth Basket", "80.00", "Mixed", true),
  product("100004", newArrFour, "Funny toys for babies", "60.00", "Mixed"),
];

export const bestSellers = [
  product("1011", bestSellerOne, "Flower Base", "35.00", "Black and White", true),
  product("1012", bestSellerTwo, "New Backpack", "180.00", "Gray"),
  product("1013", bestSellerThree, "Household materials", "25.00", "Mixed", true),
  product("1014", bestSellerFour, "Travel Bag", "220.00", "Black"),
];

export const specialOffers = [
  product("1101", spfOne, "Cap for Boys", "35.00", "Black and White", true),
  product("1102", spfTwo, "Tea Table", "180.00", "Gray", true),
  heroProduct,
  product("1104", spfFour, "Sun glasses", "220.00", "Black", true),
];
