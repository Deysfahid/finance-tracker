// Mock product database — no paid APIs, no scraping
const MOCK_PRODUCTS = {
  // Electronics
  "iphone 13": { amazon: 52000, flipkart: 50999, croma: 51500, myntra: 51800, tatacliq: 51200, category: "Smartphones" },
  "iphone 14": { amazon: 69999, flipkart: 68999, croma: 70000, myntra: 69500, tatacliq: 69200, category: "Smartphones" },
  "iphone 15": { amazon: 79999, flipkart: 78500, croma: 80000, myntra: 79200, tatacliq: 78800, category: "Smartphones" },
  "iphone 15 pro": { amazon: 134900, flipkart: 133000, croma: 135000, myntra: 134000, tatacliq: 133500, category: "Smartphones" },
  "samsung galaxy s23": { amazon: 74999, flipkart: 72999, croma: 75000, myntra: 73900, tatacliq: 73500, category: "Smartphones" },
  "samsung galaxy s24": { amazon: 79999, flipkart: 77999, croma: 80000, myntra: 78900, tatacliq: 78500, category: "Smartphones" },
  "samsung galaxy s24 ultra": { amazon: 129999, flipkart: 127999, croma: 130000, myntra: 128500, tatacliq: 128000, category: "Smartphones" },
  "oneplus 12": { amazon: 64999, flipkart: 63999, croma: 65000, myntra: 64499, tatacliq: 64200, category: "Smartphones" },
  "oneplus 12r": { amazon: 39999, flipkart: 38999, croma: 40000, myntra: 39499, tatacliq: 39200, category: "Smartphones" },
  "redmi note 13": { amazon: 17999, flipkart: 17499, croma: 18000, myntra: 17799, tatacliq: 17600, category: "Smartphones" },
  "realme 12 pro": { amazon: 26999, flipkart: 25999, croma: 27000, myntra: 26499, tatacliq: 26200, category: "Smartphones" },
  "poco x6 pro": { amazon: 26999, flipkart: 25999, croma: 27000, myntra: 26499, tatacliq: 26200, category: "Smartphones" },
  
  // Laptops
  "macbook air m2": { amazon: 114900, flipkart: 112999, croma: 115000, myntra: 113900, tatacliq: 113500, category: "Laptops" },
  "macbook air m3": { amazon: 134900, flipkart: 132999, croma: 135000, myntra: 133900, tatacliq: 133500, category: "Laptops" },
  "macbook pro m3": { amazon: 169900, flipkart: 168999, croma: 171000, myntra: 169000, tatacliq: 168500, category: "Laptops" },
  "dell xps 15": { amazon: 154990, flipkart: 152999, croma: 155000, myntra: 154000, tatacliq: 153500, category: "Laptops" },
  "hp pavilion 15": { amazon: 54990, flipkart: 53499, croma: 55000, myntra: 53990, tatacliq: 53700, category: "Laptops" },
  "lenovo ideapad slim 5": { amazon: 47990, flipkart: 46999, croma: 48000, myntra: 47490, tatacliq: 47200, category: "Laptops" },
  "asus rog strix g15": { amazon: 84990, flipkart: 82999, croma: 85000, myntra: 83990, tatacliq: 83500, category: "Laptops" },
  "asus vivobook 15": { amazon: 42990, flipkart: 41499, croma: 43000, myntra: 41990, tatacliq: 41700, category: "Laptops" },
  
  // Headphones & Audio
  "sony wh-1000xm5": { amazon: 26990, flipkart: 25999, croma: 27500, myntra: 26490, tatacliq: 26200, category: "Headphones" },
  "sony wh-1000xm4": { amazon: 19990, flipkart: 18999, croma: 20000, myntra: 19490, tatacliq: 19200, category: "Headphones" },
  "airpods pro 2": { amazon: 24900, flipkart: 23999, croma: 25000, myntra: 24490, tatacliq: 24200, category: "Headphones" },
  "airpods 3": { amazon: 17900, flipkart: 16999, croma: 18000, myntra: 17490, tatacliq: 17200, category: "Headphones" },
  "boat rockerz 450": { amazon: 1299, flipkart: 1199, croma: 1399, myntra: 1249, tatacliq: 1299, category: "Headphones" },
  "boat rockerz 550": { amazon: 1999, flipkart: 1799, croma: 2099, myntra: 1899, tatacliq: 1950, category: "Headphones" },
  "jbl tune 510bt": { amazon: 999, flipkart: 899, croma: 1099, myntra: 949, tatacliq: 999, category: "Headphones" },
  "jbl charge 5": { amazon: 13999, flipkart: 13499, croma: 14000, myntra: 13799, tatacliq: 13600, category: "Speakers" },
  "jbl flip 6": { amazon: 8999, flipkart: 8499, croma: 9000, myntra: 8799, tatacliq: 8700, category: "Speakers" },
  
  // TVs
  "samsung 65 inch 4k tv": { amazon: 64999, flipkart: 62999, croma: 65500, myntra: 63999, tatacliq: 63500, category: "TVs" },
  "samsung 55 inch 4k tv": { amazon: 45999, flipkart: 43999, croma: 46500, myntra: 44999, tatacliq: 44500, category: "TVs" },
  "lg oled 55 inch": { amazon: 89990, flipkart: 87999, croma: 90000, myntra: 88990, tatacliq: 88500, category: "TVs" },
  "sony 4k 55 inch": { amazon: 79990, flipkart: 77999, croma: 80000, myntra: 78990, tatacliq: 78500, category: "TVs" },
  "oneplus 55 inch 4k": { amazon: 32999, flipkart: 31499, croma: 33000, myntra: 32499, tatacliq: 32000, category: "TVs" },
  
  // Cameras
  "canon eos r50": { amazon: 62999, flipkart: 61999, croma: 63500, myntra: 62499, tatacliq: 62000, category: "Cameras" },
  "sony alpha a6400": { amazon: 84990, flipkart: 82999, croma: 85000, myntra: 83990, tatacliq: 83500, category: "Cameras" },
  "gopro hero 12": { amazon: 36990, flipkart: 35999, croma: 37000, myntra: 36490, tatacliq: 36200, category: "Cameras" },
  "gopro hero 11": { amazon: 26990, flipkart: 25999, croma: 27000, myntra: 26490, tatacliq: 26200, category: "Cameras" },
  
  // Smartwatches
  "apple watch series 9": { amazon: 41900, flipkart: 40999, croma: 42000, myntra: 41490, tatacliq: 41200, category: "Smartwatches" },
  "apple watch ultra 2": { amazon: 89900, flipkart: 88999, croma: 90000, myntra: 89490, tatacliq: 89200, category: "Smartwatches" },
  "samsung galaxy watch 6": { amazon: 26999, flipkart: 25999, croma: 27000, myntra: 26499, tatacliq: 26200, category: "Smartwatches" },
  "samsung galaxy watch 6 classic": { amazon: 36999, flipkart: 35999, croma: 37000, myntra: 36499, tatacliq: 36200, category: "Smartwatches" },
  "oneplus watch 2": { amazon: 15999, flipkart: 15499, croma: 16000, myntra: 15799, tatacliq: 15600, category: "Smartwatches" },
  "mi band 8": { amazon: 2499, flipkart: 2299, croma: 2599, myntra: 2399, tatacliq: 2450, category: "Smartwatches" },
  
  // Tablets
  "ipad pro 12.9": { amazon: 112900, flipkart: 110999, croma: 113000, myntra: 111900, tatacliq: 111500, category: "Tablets" },
  "ipad air m2": { amazon: 59900, flipkart: 58999, croma: 60000, myntra: 59490, tatacliq: 59200, category: "Tablets" },
  "ipad 10th gen": { amazon: 37900, flipkart: 36999, croma: 38000, myntra: 37490, tatacliq: 37200, category: "Tablets" },
  "samsung galaxy tab s9": { amazon: 72999, flipkart: 70999, croma: 73000, myntra: 71999, tatacliq: 71500, category: "Tablets" },
  
  // Gaming
  "ps5": { amazon: 54990, flipkart: 52999, croma: 54000, myntra: 53990, tatacliq: 53500, category: "Gaming" },
  "ps5 slim": { amazon: 44990, flipkart: 42999, croma: 45000, myntra: 43990, tatacliq: 43500, category: "Gaming" },
  "xbox series x": { amazon: 49990, flipkart: 47999, croma: 50000, myntra: 48990, tatacliq: 48500, category: "Gaming" },
  "xbox series s": { amazon: 34990, flipkart: 32999, croma: 35000, myntra: 33990, tatacliq: 33500, category: "Gaming" },
  "nintendo switch oled": { amazon: 29999, flipkart: 28999, croma: 30000, myntra: 29499, tatacliq: 29200, category: "Gaming" },
  "nintendo switch lite": { amazon: 19999, flipkart: 18999, croma: 20000, myntra: 19499, tatacliq: 19200, category: "Gaming" },
  "ps5 controller": { amazon: 5490, flipkart: 5199, croma: 5500, myntra: 5390, tatacliq: 5350, category: "Gaming" },
  
  // Home Appliances
  "dyson v15 vacuum": { amazon: 52900, flipkart: 50999, croma: 53000, myntra: 51900, tatacliq: 51500, category: "Home Appliances" },
  "instant pot duo 7": { amazon: 6999, flipkart: 6499, croma: 7200, myntra: 6799, tatacliq: 6900, category: "Home Appliances" },
  "phillips air fryer": { amazon: 8999, flipkart: 8499, croma: 9000, myntra: 8799, tatacliq: 8850, category: "Home Appliances" },
  "lg washing machine 7kg": { amazon: 28990, flipkart: 27499, croma: 29000, myntra: 28490, tatacliq: 28200, category: "Home Appliances" },
  "samsung refrigerator 265l": { amazon: 25990, flipkart: 24499, croma: 26000, myntra: 25490, tatacliq: 25200, category: "Home Appliances" },
  "microwave oven 20l": { amazon: 5999, flipkart: 5499, croma: 6000, myntra: 5799, tatacliq: 5850, category: "Home Appliances" },
  
  // Fashion
  "nike air max": { amazon: 8999, flipkart: 8499, croma: 9000, myntra: 8699, tatacliq: 8750, category: "Fashion" },
  "puma rs-x": { amazon: 6999, flipkart: 6499, croma: 7000, myntra: 6799, tatacliq: 6850, category: "Fashion" },
  "adidas ultraboost": { amazon: 15999, flipkart: 14999, croma: 16000, myntra: 15499, tatacliq: 15500, category: "Fashion" },
  "men's cotton shirt": { amazon: 899, flipkart: 799, croma: null, myntra: 849, tatacliq: 829, category: "Fashion" },
  "women's kurti": { amazon: 799, flipkart: 699, croma: null, myntra: 749, tatacliq: 729, category: "Fashion" },
  "unisex hoodie": { amazon: 1399, flipkart: 1299, croma: null, myntra: 1349, tatacliq: 1329, category: "Fashion" },
  "denim jeans": { amazon: 1599, flipkart: 1499, croma: null, myntra: 1549, tatacliq: 1529, category: "Fashion" },
  "running shoes": { amazon: 2999, flipkart: 2799, croma: null, myntra: 2899, tatacliq: 2849, category: "Fashion" },
  "formal shoes": { amazon: 2499, flipkart: 2299, croma: null, myntra: 2399, tatacliq: 2349, category: "Fashion" },
  "sneakers": { amazon: 2199, flipkart: 1999, croma: null, myntra: 2099, tatacliq: 2050, category: "Fashion" },
  "handbag": { amazon: 1799, flipkart: 1699, croma: null, myntra: 1749, tatacliq: 1729, category: "Fashion" },
  "backpack": { amazon: 1499, flipkart: 1399, croma: null, myntra: 1449, tatacliq: 1429, category: "Fashion" },
  
  // E-Readers & Accessories
  "kindle paperwhite": { amazon: 13999, flipkart: 13499, croma: null, myntra: 13799, tatacliq: 13600, category: "E-Readers" },
  "kindle basic": { amazon: 7999, flipkart: 7499, croma: null, myntra: 7799, tatacliq: 7850, category: "E-Readers" },
  "logitech mx master 3": { amazon: 9495, flipkart: 8999, croma: 9500, myntra: 9295, tatacliq: 9350, category: "Accessories" },
  "logitech mx keys": { amazon: 7995, flipkart: 7499, croma: 8000, myntra: 7795, tatacliq: 7850, category: "Accessories" },
  "samsung ssd 1tb": { amazon: 7999, flipkart: 7499, croma: 8200, myntra: 7799, tatacliq: 7850, category: "Storage" },
  "wd my passport 2tb": { amazon: 5499, flipkart: 5199, croma: 5600, myntra: 5399, tatacliq: 5450, category: "Storage" },

  // Beauty & Personal Care
  "perfume 100ml": { amazon: 1999, flipkart: 1899, croma: null, myntra: 1949, tatacliq: 1929, category: "Beauty" },
  "face wash 150ml": { amazon: 349, flipkart: 329, croma: null, myntra: 339, tatacliq: 335, category: "Beauty" },
  "hair dryer": { amazon: 1299, flipkart: 1199, croma: 1350, myntra: 1249, tatacliq: 1230, category: "Beauty" },
  "trimmer": { amazon: 1499, flipkart: 1399, croma: 1550, myntra: 1449, tatacliq: 1429, category: "Beauty" },

  // Home & Furniture
  "office chair": { amazon: 6999, flipkart: 6499, croma: 7200, myntra: 6799, tatacliq: 6699, category: "Furniture" },
  "sofa 3 seater": { amazon: 21999, flipkart: 20999, croma: 22500, myntra: 21499, tatacliq: 21200, category: "Furniture" },
  "queen mattress": { amazon: 12999, flipkart: 11999, croma: 13200, myntra: 12499, tatacliq: 12300, category: "Furniture" },
  "study table": { amazon: 4999, flipkart: 4599, croma: 5200, myntra: 4899, tatacliq: 4750, category: "Furniture" },

  // Kitchen
  "mixer grinder": { amazon: 2999, flipkart: 2799, croma: 3100, myntra: 2899, tatacliq: 2850, category: "Kitchen" },
  "pressure cooker 5l": { amazon: 1999, flipkart: 1899, croma: 2100, myntra: 1950, tatacliq: 1929, category: "Kitchen" },
  "non stick cookware set": { amazon: 2499, flipkart: 2299, croma: 2600, myntra: 2399, tatacliq: 2350, category: "Kitchen" },

  // Sports & Fitness
  "cricket bat": { amazon: 1499, flipkart: 1399, croma: null, myntra: 1449, tatacliq: 1429, category: "Sports" },
  "football": { amazon: 899, flipkart: 799, croma: null, myntra: 849, tatacliq: 829, category: "Sports" },
  "yoga mat": { amazon: 699, flipkart: 649, croma: null, myntra: 679, tatacliq: 669, category: "Sports" },
  "dumbbell set": { amazon: 2499, flipkart: 2299, croma: null, myntra: 2399, tatacliq: 2350, category: "Sports" },

  // Books & Stationery
  "self help book": { amazon: 399, flipkart: 349, croma: null, myntra: 379, tatacliq: 365, category: "Books" },
  "notebook set": { amazon: 299, flipkart: 279, croma: null, myntra: 289, tatacliq: 285, category: "Books" },
  "ball pens pack": { amazon: 199, flipkart: 179, croma: null, myntra: 189, tatacliq: 185, category: "Stationery" },
  "gel pens pack": { amazon: 249, flipkart: 229, croma: null, myntra: 239, tatacliq: 235, category: "Stationery" },
  "a4 paper 500 sheets": { amazon: 329, flipkart: 309, croma: null, myntra: 319, tatacliq: 315, category: "Stationery" },
  "stapler": { amazon: 199, flipkart: 179, croma: null, myntra: 189, tatacliq: 185, category: "Stationery" },
  "desk organizer": { amazon: 349, flipkart: 329, croma: null, myntra: 339, tatacliq: 335, category: "Stationery" },

  // Toys & Games
  "lego classic set": { amazon: 1999, flipkart: 1899, croma: null, myntra: 1949, tatacliq: 1929, category: "Toys" },
  "remote control car": { amazon: 1299, flipkart: 1199, croma: null, myntra: 1249, tatacliq: 1230, category: "Toys" },

  // Jewelry & Accessories
  "silver ring": { amazon: 1499, flipkart: 1399, croma: null, myntra: 1449, tatacliq: 1429, category: "Jewelry" },
  "gold plated necklace": { amazon: 1999, flipkart: 1899, croma: null, myntra: 1949, tatacliq: 1929, category: "Jewelry" },
  "stud earrings": { amazon: 799, flipkart: 749, croma: null, myntra: 769, tatacliq: 759, category: "Jewelry" },
  "bracelet": { amazon: 699, flipkart: 649, croma: null, myntra: 679, tatacliq: 665, category: "Jewelry" },

  // Baby Care
  "baby diapers pack": { amazon: 999, flipkart: 949, croma: null, myntra: 979, tatacliq: 965, category: "Baby Care" },
  "baby wipes 72": { amazon: 299, flipkart: 279, croma: null, myntra: 289, tatacliq: 285, category: "Baby Care" },
  "baby lotion 200ml": { amazon: 349, flipkart: 329, croma: null, myntra: 339, tatacliq: 335, category: "Baby Care" },
  "baby shampoo 200ml": { amazon: 299, flipkart: 279, croma: null, myntra: 289, tatacliq: 285, category: "Baby Care" },
  "baby stroller": { amazon: 6999, flipkart: 6499, croma: null, myntra: 6799, tatacliq: 6699, category: "Baby Care" },

  // Automotive
  "car vacuum cleaner": { amazon: 1499, flipkart: 1399, croma: 1550, myntra: 1449, tatacliq: 1429, category: "Automotive" },
  "bike helmet": { amazon: 1999, flipkart: 1899, croma: 2100, myntra: 1949, tatacliq: 1929, category: "Automotive" },

  // Pet Supplies
  "dog food 3kg": { amazon: 999, flipkart: 949, croma: null, myntra: 979, tatacliq: 965, category: "Pet Supplies" },
  "cat litter 5kg": { amazon: 699, flipkart: 649, croma: null, myntra: 679, tatacliq: 665, category: "Pet Supplies" },
  
  // 10-Min Delivery - Grocery Apps
  "blinkit": { blinkit: 0, zepto: 0, dunzo: 0, category: "Quick Commerce" },
  "zepto": { blinkit: 0, zepto: 0, dunzo: 0, category: "Quick Commerce" },
  "dunzo": { blinkit: 0, zepto: 0, dunzo: 0, category: "Quick Commerce" },
  
  // Grocery Products (10-min delivery)
  "milk 1 liter": { blinkit: 32, zepto: 30, dunzo: 35, amazon: 45, flipkart: 42, category: "Grocery" },
  "bread": { blinkit: 35, zepto: 32, dunzo: 38, amazon: 50, flipkart: 48, category: "Grocery" },
  "eggs 12 pack": { blinkit: 75, zepto: 72, dunzo: 80, amazon: 90, flipkart: 85, category: "Grocery" },
  "butter 100g": { blinkit: 150, zepto: 145, dunzo: 160, amazon: 180, flipkart: 175, category: "Grocery" },
  "cheese 200g": { blinkit: 180, zepto: 175, dunzo: 190, amazon: 220, flipkart: 210, category: "Grocery" },
  "banana 1 dozen": { blinkit: 45, zepto: 40, dunzo: 50, amazon: 60, flipkart: 55, category: "Grocery" },
  "apple 1 kg": { blinkit: 120, zepto: 115, dunzo: 130, amazon: 150, flipkart: 140, category: "Grocery" },
  "tomato 1 kg": { blinkit: 40, zepto: 35, dunzo: 45, amazon: 55, flipkart: 50, category: "Grocery" },
  "onion 1 kg": { blinkit: 35, zepto: 30, dunzo: 40, amazon: 50, flipkart: 45, category: "Grocery" },
  "potato 1 kg": { blinkit: 30, zepto: 25, dunzo: 35, amazon: 40, flipkart: 35, category: "Grocery" },
  "rice 1 kg": { blinkit: 80, zepto: 75, dunzo: 85, amazon: 100, flipkart: 95, category: "Grocery" },
  "wheat flour 1 kg": { blinkit: 45, zepto: 42, dunzo: 50, amazon: 55, flipkart: 52, category: "Grocery" },
  "sugar 1 kg": { blinkit: 45, zepto: 42, dunzo: 50, amazon: 55, flipkart: 52, category: "Grocery" },
  "salt 1 kg": { blinkit: 20, zepto: 18, dunzo: 25, amazon: 30, flipkart: 28, category: "Grocery" },
  "oil 1 liter": { blinkit: 180, zepto: 175, dunzo: 190, amazon: 220, flipkart: 210, category: "Grocery" },
  "maggi 12 pack": { blinkit: 120, zepto: 115, dunzo: 130, amazon: 150, flipkart: 140, category: "Grocery" },
  "chips 10 pack": { blinkit: 150, zepto: 145, dunzo: 160, amazon: 180, flipkart: 170, category: "Grocery" },
  "water bottle 24 pack": { blinkit: 100, zepto: 95, dunzo: 110, amazon: 130, flipkart: 120, category: "Grocery" },
  "tea 250g": { blinkit: 180, zepto: 175, dunzo: 190, amazon: 220, flipkart: 210, category: "Grocery" },
  "coffee 100g": { blinkit: 250, zepto: 245, dunzo: 260, amazon: 320, flipkart: 300, category: "Grocery" },
  "detergent 1 kg": { blinkit: 350, zepto: 340, dunzo: 370, amazon: 420, flipkart: 400, category: "Grocery" },
  "shampoo 400ml": { blinkit: 280, zepto: 270, dunzo: 300, amazon: 350, flipkart: 330, category: "Grocery" },
  "toothpaste": { blinkit: 80, zepto: 75, dunzo: 90, amazon: 110, flipkart: 100, category: "Grocery" },
  "soap 4 pack": { blinkit: 100, zepto: 95, dunzo: 110, amazon: 140, flipkart: 130, category: "Grocery" },
  "disposable diapers": { blinkit: 450, zepto: 440, dunzo: 480, amazon: 550, flipkart: 520, category: "Grocery" },
  "rice bag 5 kg": { blinkit: 380, zepto: 370, dunzo: 400, amazon: 480, flipkart: 450, category: "Grocery" },
  "atta 5 kg": { blinkit: 200, zepto: 195, dunzo: 220, amazon: 260, flipkart: 240, category: "Grocery" },
  "sugar 5 kg": { blinkit: 200, zepto: 195, dunzo: 220, amazon: 260, flipkart: 240, category: "Grocery" },
  "oil 5 liter": { blinkit: 850, zepto: 830, dunzo: 900, amazon: 1050, flipkart: 1000, category: "Grocery" },
};

// @desc    Search product prices
// @route   GET /api/products/search?q=iphone
// @access  Private
const searchProduct = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Search query too short' });
    }

    const query = q.trim().toLowerCase();

    // Exact match first
    let productData = MOCK_PRODUCTS[query];
    let matchedName = query;

    // Fuzzy search: find partial matches
    if (!productData) {
      const keys = Object.keys(MOCK_PRODUCTS);
      const matches = keys.filter(k => k.includes(query) || query.includes(k));
      if (matches.length > 0) {
        matchedName = matches[0];
        productData = MOCK_PRODUCTS[matchedName];
      }
    }

    if (!productData) {
      // Return suggestions
      const allKeys = Object.keys(MOCK_PRODUCTS);
      const suggestions = allKeys.filter(k => {
        const words = query.split(' ');
        return words.some(w => k.includes(w) && w.length > 2);
      }).slice(0, 5);

      return res.status(404).json({
        success: false,
        message: `Product "${q}" not found in database`,
        suggestions
      });
    }

    // Build price comparison
    const prices = [];
    const platforms = {
      amazon: { name: 'Amazon', url: (q) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}` },
      flipkart: { name: 'Flipkart', url: (q) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` },
      croma: { name: 'Croma', url: (q) => `https://www.croma.com/searchB?q=${encodeURIComponent(q)}` },
      myntra: { name: 'Myntra', url: (q) => `https://www.myntra.com/search?q=${encodeURIComponent(q)}` },
      tatacliq: { name: 'Tata Cliq', url: (q) => `https://www.tatacliq.com/search/?searchText=${encodeURIComponent(q)}` },
      blinkit: { name: 'Blinkit ⚡', url: (q) => `https://blinkit.com/?q=${encodeURIComponent(q)}` },
      zepto: { name: 'Zepto ⚡', url: (q) => `https://www.zeptonow.com/search?query=${encodeURIComponent(q)}` },
      dunzo: { name: 'Dunzo ⚡', url: (q) => `https://www.dunzo.com/search?query=${encodeURIComponent(q)}` },
    };

    for (const [key, platform] of Object.entries(platforms)) {
      if (productData[key] !== undefined && productData[key] !== null && productData[key] !== 0) {
        prices.push({ platform: platform.name, price: productData[key], url: platform.url(q) });
      }
    }

    // Sort by price
    prices.sort((a, b) => a.price - b.price);
    const bestDeal = prices[0];

    res.json({
      success: true,
      product: {
        name: matchedName,
        category: productData.category,
        bestDeal,
        prices,
        searchQuery: q
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all available products (for autocomplete)
// @route   GET /api/products/list
// @access  Private
const listProducts = async (req, res) => {
  try {
    const products = Object.keys(MOCK_PRODUCTS).map(name => ({
      name,
      category: MOCK_PRODUCTS[name].category
    }));
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { searchProduct, listProducts };
