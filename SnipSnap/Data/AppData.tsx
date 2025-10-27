export const salonCategory: {
    [id: string]: {
      title: string;
      image: string;
    };
  } = {
    "Haircut & Styling": {
      title: "Haircut & Styling",
      image: "https://bmmagazine.co.uk/wp-content/uploads/2023/11/shutterstock_270375638-2048x1365.jpg",
    },
    "Braids & Twists": {
      title: "Braids & Twists",
      image: "https://i0.wp.com/www.poeticjusticebraids.net/wp-content/uploads/2015/08/janet-jackson-poetic-justice-braids.png",
    },
    "Weaves & Extensions": {
      title: "Weaves & Extensions",
      image: "https://media.istockphoto.com/id/183341611/photo/hair-extension.jpg?s=1024x1024&w=is&k=20&c=BUoNOTh09eDlozPTIJJe_ONae6cdksNmxYndHBRSI4g=",
    },
    "Hair Coloring": {
      title: "Hair Coloring & Dying",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
    },
    "Natural Hair Care": {
      title: "Natural Hair Care",
      image: "https://images.ctfassets.net/r9udlqyetmm3/7fEAdAjKqzpzce76rJnwS0/7a3c3b4042211a298a61d70684f03853/D-Pantene-Detangle_1920x566.jpg?fm=webp",
    },
    "Locs (Dreadlocks)": {
      title: "Locs (Dreadlocks)",
      image: "https://www.hair.com/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-hair-us-Library/default/dw47c30df9/project/loreal/brand-sites/salonsecret/americas/us/article-pictures/jessie/locs-for-men-header.jpg?sw=2000&sh=400&sm=fit&q=70",
    },
    "Barber Services": {
      title: "Barber Services",
      image: "https://cdn.prod.website-files.com/66708710e8fca021d73c8315/66708a7b6e820a06081a7f54_642eb4ada9b94785d5563601_Common-Barber-Services-1.jpeg",
    },
    "Kids’ Hair & Care": {
      title: "Kids’ Hair & Care",
      image: "https://image.hotbraids.com/upload/assets/20241127/17326998641629.jpeg",
    },
    "Wedding / Bridal Hair": {
      title: "Wedding / Bridal Hair",
      image: "https://cdn0.hitched.co.uk/article/9391/original/1920/jpg/71939-7-pearl-studded-bun.webp",
    },
    "Hair Treatment": {
      title: "Hair Treatment",
      image: "https://imagehairlondon.co.uk/wp-content/uploads/2025/06/tenweb_media_soeocq8cj.webp",
    },
    "Wig Installation": {
      title: "Wig Installation",
      image: "https://coverclap.com/assets/blog/install-lace-front-wig/black-woman-wig-install.jpg",
    },
    "Men’s Grooming": {
      title: "Men’s Grooming",
      image: "https://mademanbarber.com/cdn/shop/articles/20_Must-Know_Grooming_Tips_For_Men_1340x550_crop_center.jpg?v=1727685525",
    },
  };

  // ✅ Define a type for location
type LocationType = {
    latitude: string;
    longitude: string;
  };

  //Each location is a few kilometers away (from 0.5 km to about 9–10 km).
  export const birminghamSalons: {
    [id: string]: {
      name: string;
      image: string;
      logo: string,
      location: {
        latitude: number;
        longitude: number;
        distance: string;
        area: string;
      };
    };
  } = {
    "1": {
      name: "Glam Studio - City Centre",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/hair-salon-logo-design-template-cec2f4ebd3c26a13f805033c6b1e9776_screen.jpg?ts=1745492125",
      location: {
        latitude: 52.4870,
        longitude: -1.8920,
        distance: "0.5 km",
        area: "Birmingham City Centre",
      },
    },
    "2": {
      name: "Elegance Touch - Digbeth",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "https://www.creativefabrica.com/wp-content/uploads/2019/03/Women-face-hair-salon-logo-vector-by-DEEMKA-STUDIO-2.jpg",
      location: {
        latitude: 52.4805,
        longitude: -1.8780,
        distance: "1.2 km",
        area: "Digbeth",
      },
    },
    "3": {
      name: "Golden Comb - Jewellery Quarter",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "https://i.pinimg.com/736x/01/9f/73/019f736cf619782c03585ee5d496579f.jpg",
      location: {
        latitude: 52.4925,
        longitude: -1.8755,
        distance: "2.0 km",
        area: "Jewellery Quarter",
      },
    },
    "4": {
      name: "Urban Chic - Edgbaston",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "",
      location: {
        latitude: 52.4745,
        longitude: -1.9080,
        distance: "3.1 km",
        area: "Edgbaston",
      },
    },
    "5": {
      name: "Luxury Locks - Handsworth",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/company-logo%2C-beauty-salon-logo%2C-salon-logo-design-template-621f1420af00aaf7a4445645ac1a9c58_screen.jpg?ts=1698960641",
      location: {
        latitude: 52.5050,
        longitude: -1.9150,
        distance: "4.8 km",
        area: "Handsworth",
      },
    },
    "6": {
      name: "Pure Beauty - Small Heath",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "https://png.pngtree.com/png-clipart/20240715/original/pngtree-a-gold-gradient-womens-hair-salon-logo-design-png-image_15564264.png",
      location: {
        latitude: 52.4685,
        longitude: -1.8500,
        distance: "6.2 km",
        area: "Small Heath",
      },
    },
    "7": {
      name: "The Hair Spot - Selly Oak",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "",
      location: {
        latitude: 52.4560,
        longitude: -1.9200,
        distance: "7.3 km",
        area: "Selly Oak",
      },
    },
    "8": {
      name: "Glow & Glam - Perry Barr",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "",
      location: {
        latitude: 52.5140,
        longitude: -1.8600,
        distance: "8.4 km",
        area: "Perry Barr",
      },
    },
    "9": {
      name: "Elite Touch - Harborne",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "",
      location: {
        latitude: 52.4750,
        longitude: -1.9700,
        distance: "9.2 km",
        area: "Harborne",
      },
    },
    "10": {
      name: "Crown Beauty - Erdington",
      image: "https://m.media-amazon.com/images/I/71J0VLcnMJL._AC_SX679_.jpg",
      logo: "",
      location: {
        latitude: 52.5250,
        longitude: -1.8300,
        distance: "10.0 km",
        area: "Erdington",
      },
    },
  };

  export const salonLocations = [
    {
      id: "1",
      name: "Oldbury",
      location: {
        latitude: 52.5010,
        longitude: -2.0151,
        distance: "9.2 km",
        area: "Oldbury, B68",
        postcode: "B68 0AP",
      },
    },
    {
      id: "2",
      name: "Selly Oak",
      location: {
        latitude: 52.4414,
        longitude: -1.9351,
        distance: "5.6 km",
        area: "Selly Oak, B29",
        postcode: "B29 6BS",
      },
    },
    {
      id: "3",
      name: "Harborne",
      location: {
        latitude: 52.4583,
        longitude: -1.9642,
        distance: "4.5 km",
        area: "Harborne, B17",
        postcode: "B17 9PU",
      },
    },
    {
      id: "4",
      name: "Edgbaston",
      location: {
        latitude: 52.4671,
        longitude: -1.9158,
        distance: "2.8 km",
        area: "Edgbaston, B15",
        postcode: "B15 2RS",
      },
    },
    {
      id: "5",
      name: "Smethwick",
      location: {
        latitude: 52.4927,
        longitude: -1.9676,
        distance: "6.1 km",
        area: "Smethwick, B66",
        postcode: "B66 4BZ",
      },
    },
    {
      id: "6",
      name: "West Bromwich",
      location: {
        latitude: 52.5187,
        longitude: -1.9950,
        distance: "8.7 km",
        area: "West Bromwich, B70",
        postcode: "B70 9QL",
      },
    },
    {
      id: "7",
      name: "Bournville",
      location: {
        latitude: 52.4243,
        longitude: -1.9356,
        distance: "7.0 km",
        area: "Bournville, B30",
        postcode: "B30 2LU",
      },
    },
    {
      id: "8",
      name: "Quinton",
      location: {
        latitude: 52.4560,
        longitude: -2.0043,
        distance: "8.3 km",
        area: "Quinton, B32",
        postcode: "B32 1AF",
      },
    },
    {
      id: "9",
      name: "Northfield",
      location: {
        latitude: 52.4084,
        longitude: -1.9725,
        distance: "9.8 km",
        area: "Northfield, B31",
        postcode: "B31 2LU",
      },
    },
    {
      id: "10",
      name: "Halesowen",
      location: {
        latitude: 52.4500,
        longitude: -2.0495,
        distance: "12.1 km",
        area: "Halesowen, B63",
        postcode: "B63 4AB",
      },
    },
  ];

  export const recentSalonLocationsSearches = [
    {
      id: "3",
      name: "Harborne",
      location: {
        latitude: 52.4583,
        longitude: -1.9642,
        distance: "4.5 km",
        area: "Harborne, B17",
        postcode: "B17 9PU",
      },
    },
    {
      id: "4",
      name: "Edgbaston",
      location: {
        latitude: 52.4671,
        longitude: -1.9158,
        distance: "2.8 km",
        area: "Edgbaston, B15",
        postcode: "B15 2RS",
      },
    },
    {
      id: "5",
      name: "Smethwick",
      location: {
        latitude: 52.4927,
        longitude: -1.9676,
        distance: "6.1 km",
        area: "Smethwick, B66",
        postcode: "B66 4BZ",
      },
    },
    {
      id: "9",
      name: "Northfield",
      location: {
        latitude: 52.4084,
        longitude: -1.9725,
        distance: "9.8 km",
        area: "Northfield, B31",
        postcode: "B31 2LU",
      },
    },
  ];

  
  
  
  