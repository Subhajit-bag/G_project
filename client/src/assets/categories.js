import healthImage from './Health.jpg';
import freshProduce from './Fresh Produce.jpg';
import Dairyeggs from './Dairy & Eggs.jpg';
import Bakerybread from './Bakery & Bread.jpg';
import Meat from './Meat.jpeg';
import canned from './canned.jfif';
import spices from './spices.jpg';
import Frozenfood from './Frozenfood.jpg';
import softdrinks from './soft-drinks.jpg';
import snacks from './snacks.jfif';  
import personalcare from './personal-care.jpg';   
import petSupplies from './pet-supplies.jpg';
import bs2 from './bs2 (2).jpg';


const categories = [
  { name: "Fresh Produce (Fruits & Vegetables)", color: "#FFEB3B", image: freshProduce, path: "fruits" },
  { name: "Dairy & Eggs", color: "#81C784", image: Dairyeggs, path: "dairy-eggs" },
  { name: "Bakery & Bread", color: "#FFF176", image: Bakerybread, path: "bakery" },
  { name: "Meat, Poultry & Seafood", color: "#FFAB91", image: Meat, path: "meat" },
  { name: "Canned & Packaged Goods (Center Store)", color: "#B39DDB", image: canned, path: "canned" },
  { name: "Spices, Condiments & Oils", color: "#FFD54F", image: spices, path: "spices" },
  { name: "Frozen Foods", color: "#4FC3F7", image: Frozenfood, path: "frozen" },
  { name: "Beverages", color: "#4DB6AC", image: softdrinks, path: "beverages" },
  { name: "Snacks & Confectionery", color: "#F06292", image: snacks, path: "snacks" },
  { name: "Personal Care & Household Essentials", color: "#A1887F", image: personalcare, path: "personal-care" },
  { name: "Health/Organic/Natural Foods", color: "#AED581", image: healthImage, path: "health" },
  { name: "Pet Supplies (in many supermarkets)", color: "#90A4AE", image: petSupplies, path: "pet-supplies" },
];

export default categories;
