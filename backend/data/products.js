const products = [
  {
    name: "Men T-Shirt",
    description: "Comfortable cotton t-shirt",
    price: 1500,
    image:
      "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000410533071009/8VGb0PgoWrg-410533071009_4.jpg",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Men Jacket",
    description: "Winter jacket for men",
    price: 5500,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1y6yqLmBzmzW6E-DVStt_msVevSpIaSQoA&s",
    category: "Men",
    sizes: ["M", "L", "XL"],
  },
  {
    name: "Men Jeans",
    description: "Slim fit denim jeans",
    price: 3800,
    image:
      "https://cdn.shopify.com/s/files/1/0557/0612/4373/files/7TE7083L_1C5_1.jpg?v=1748556706",
    category: "Men",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    name: "Men Sneakers",
    description: "Stylish running sneakers",
    price: 4200,
    image:
      "https://nothingnew.com/cdn/shop/files/1024x1024-Unisex-Verge-OceanPine-090623-3.4_600x.jpg?v=1694472674",
    category: "Men",
    sizes: ["6", "7", "8", "9"],
  },
  {
    name: "Men Shirt",
    description: "Cotton comfortable shirt",
    price: 2500,
    image: "https://m.media-amazon.com/images/I/81Tshj21hdL._AC_UY1000_.jpg",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },

  {
    name: "Women Hoodie",
    description: "Warm hoodie",
    price: 3200,
    image:
      "https://images-cdn.ubuy.qa/63512dabd5a2286d2277f61b-gibobby-gray-zip-up-hoodie-women-s.jpg",
    category: "Women",
    sizes: ["M", "L", "XL"],
  },
  {
    name: "Women Sandals",
    description: "Comfortable flat sandals",
    price: 1500,
    image:
      "https://tiimg.tistatic.com/fp/1/007/767/leather-light-brown-trendy-casual-wear-high-heels-ladies-sandals-with-6-inch-size-562.jpg",
    category: "Women",
    sizes: ["6", "7", "8", "9"],
  },
  {
    name: "Women Handbag",
    description: "Leather handbag",
    price: 5000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReqArpBrsiAzUA-1Z6F--o2kppJmBY1CwTtg&s",
    category: "Women",
    sizes: ["small", "medium"],
  },
  {
    name: "Women Skirt",
    description: "Casual cotton skirt",
    price: 2200,
    image: "https://m.media-amazon.com/images/I/41TfEw3VU7L._AC_SY1000_.jpg",
    category: "Women",
    sizes: ["S", "M", "L"],
  },
  {
    name: "Kids T-Shirt",
    description: "Soft cotton kids t-shirt",
    price: 1200,
    image:
      "https://images-platform.99static.com//ycnWnna6x0pmydBYvZzOFlJ8s4E=/0x134:960x1094/fit-in/500x500/projects-files/43/4363/436368/7b63bff6-f038-4d77-90a5-05ed82376382.jpg",
    category: "Kids",
    sizes: ["S", "M"],
  },
  {
    name: "Kids Shorts",
    description: "Lightweight summer shorts",
    price: 1000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzzT9PpqTojrxEoWZE0hZPwNuNPtPfgctDGA&s",
    category: "Kids",
    sizes: ["S", "M", "L"],
  },
  {
    name: "Kids Sneakers",
    description: "Durable sneakers for kids",
    price: 1800,
    image:
      "https://www.gerberchildrenswear.com/cdn/shop/products/Gerber-Childrenswear_1-pack-infant-and-toddler-boys-blue-colorblock-sneaker-23s-s_image_4.jpg?v=1707020411&width=1080",
    category: "Kids",
    sizes: ["4", "5", "6"],
  },
  {
    name: "Kids Hoodie",
    description: "Warm hoodie for kids",
    price: 2000,
    image:
      "https://i5.walmartimages.com/asr/9361d298-f668-495c-ac0c-fd4e12ab4ff3.c89ae1e1938f6647c1d901936033d776.jpeg",
    category: "Kids",
    sizes: ["S", "M", "L"],
  },
  {
    name: "Men Cap",
    description: "Adjustable cotton cap",
    price: 800,
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/8883011/1.jpg?1319",
    category: "Men",
    sizes: ["small", "medium", "large"],
  },
  {
    name: "Men Belt",
    description: "Leather belt",
    price: 1200,
    image: "https://m.media-amazon.com/images/I/519t2kW6KCS._AC_UY350_.jpg",
    category: "Men",
    sizes: ["M", "L", "XL"],
  },
  {
    name: "Women Sunglasses",
    description: "UV protection sunglasses",
    price: 2000,
    image: "https://m.media-amazon.com/images/I/31M7oMp8qcL.jpg",
    category: "Women",
    sizes: ["small", "medium", "large"],
  },
  {
    name: "Women Boots",
    description: "Leather ankle boots",
    price: 4800,
    image:
      "https://assets.ajio.com/medias/sys_master/root/20230610/b9Ak/64837e27d55b7d0c635f0437/-1117Wx1400H-466257969-brown-MODEL5.jpg",
    category: "Women",
    sizes: ["6", "7", "8", "9"],
  },
  {
    name: "Men Watch",
    description: "Analog wristwatch",
    price: 3500,
    image:
      "https://www.anguscoote.com.au/content/products/citizen-mens-watch-5069716-94651.jpg",
    category: "Men",
    sizes: ["short", "regular", "long"],
  },
  {
    name: "Kids Cap",
    description: "Fun printed cap",
    price: 700,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTts6QbchWQAooKVVX7sTkGPIJQWlhJd5Pt7g&s",
    category: "Kids",
    sizes: ["S", "M"],
  },
  {
    name: "Women Necklace",
    description: "Gold plated necklace",
    price: 2800,
    image:
      "https://www.kayoutlet.com/productimages/processed/V-834887402_0_800.jpg?pristine=true",
    category: "Women",
    sizes: ["18inch", "20inch", "22inch"],
  },
  {
    name: "Men Hoodie",
    description: "Casual cotton hoodie",
    price: 3000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDMb7ZFzBlsXduUqkDF4M9csee18KU3e3E2w&s",
    category: "Men",
    sizes: ["M", "L", "XL"],
  },
  {
    name: "Women Blouse",
    description: "Silk evening blouse",
    price: 3300,
    image:
      "https://ags-live.cdn.aboutyou.cloud/images/eab6575491f3b8e276cec7115f4e822f.jpg?brightness=1&width=800&height=1067&quality=75&bg=FFFFFF",
    category: "Women",
    sizes: ["S", "M", "L"],
  },
  {
    name: "Kids Jacket",
    description: "Winter jacket for kids",
    price: 2500,
    image: "https://m.media-amazon.com/images/I/61ak057l9WL._AC_UY1000_.jpg",
    category: "Kids",
    sizes: ["S", "M", "L"],
  },
  {
    name: "Kids Socks",
    description: "Pack of 5 cotton socks",
    price: 500,
    image:
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/a72e0de0f60b4d8c971bae58baab1ff6_9366/Graphic_Socks_3_Pair_Pack_Kids_Pink_IY2673_01_standard.jpg",
    category: "Kids",
    sizes: ["S", "M", "L"],
  },
];

module.exports = products;
