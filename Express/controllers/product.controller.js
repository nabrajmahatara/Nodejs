// export const productList=async(req,res)=>{
    
//         res.status(200).json({
//             success:"True",
//             message:"Welcome to Icp confession server"
//         })}


//         module.exports = {productList}

export const productList = async (req,res)=>{
    res.status(200).json({
        success:true,
        data:[
  {
    "id": 1,
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse with adjustable DPI.",
    "category": "Electronics",
    "brand": "LogiTech",
    "price": 29.99,
    "stock": 120,
    "rating": 4.6,
    "image": "https://example.com/images/mouse.jpg"
  },
  {
    "id": 2,
    "name": "Mechanical Keyboard",
    "description": "RGB mechanical keyboard with blue switches.",
    "category": "Electronics",
    "brand": "KeyMaster",
    "price": 79.99,
    "stock": 80,
    "rating": 4.8,
    "image": "https://example.com/images/keyboard.jpg"
  },
  {
    "id": 3,
    "name": "Gaming Headset",
    "description": "Surround sound headset with noise-canceling microphone.",
    "category": "Electronics",
    "brand": "SoundX",
    "price": 59.99,
    "stock": 45,
    "rating": 4.5,
    "image": "https://example.com/images/headset.jpg"
  },
  {
    "id": 4,
    "name": "Smart Watch",
    "description": "Fitness tracking smartwatch with heart rate monitor.",
    "category": "Wearables",
    "brand": "FitPro",
    "price": 149.99,
    "stock": 60,
    "rating": 4.4,
    "image": "https://example.com/images/smartwatch.jpg"
  },
  {
    "id": 5,
    "name": "Bluetooth Speaker",
    "description": "Portable waterproof Bluetooth speaker.",
    "category": "Audio",
    "brand": "BoomSound",
    "price": 49.99,
    "stock": 95,
    "rating": 4.7,
    "image": "https://example.com/images/speaker.jpg"
  },
  {
    "id": 6,
    "name": "USB-C Hub",
    "description": "7-in-1 USB-C hub with HDMI and card reader.",
    "category": "Accessories",
    "brand": "ConnectPro",
    "price": 39.99,
    "stock": 110,
    "rating": 4.3,
    "image": "https://example.com/images/hub.jpg"
  },
  {
    "id": 7,
    "name": "Laptop Backpack",
    "description": "Water-resistant backpack fits up to 15.6-inch laptops.",
    "category": "Bags",
    "brand": "TravelGear",
    "price": 44.99,
    "stock": 75,
    "rating": 4.6,
    "image": "https://example.com/images/backpack.jpg"
  },
  {
    "id": 8,
    "name": "4K Monitor",
    "description": "27-inch UHD IPS monitor with HDR support.",
    "category": "Monitors",
    "brand": "ViewMax",
    "price": 299.99,
    "stock": 30,
    "rating": 4.8,
    "image": "https://example.com/images/monitor.jpg"
  },
  {
    "id": 9,
    "name": "External SSD",
    "description": "1TB portable USB 3.2 external SSD.",
    "category": "Storage",
    "brand": "FastDrive",
    "price": 129.99,
    "stock": 50,
    "rating": 4.9,
    "image": "https://example.com/images/ssd.jpg"
  },
  {
    "id": 10,
    "name": "Webcam",
    "description": "1080p HD webcam with built-in microphone.",
    "category": "Accessories",
    "brand": "VisionCam",
    "price": 69.99,
    "stock": 65,
    "rating": 4.4,
    "image": "https://example.com/images/webcam.jpg"
  }
]
    })
}