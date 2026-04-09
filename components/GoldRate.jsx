// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function GoldRate() {
//   const [rate, setRate] = useState("Loading...");

//   useEffect(() => {
//     const fetchGoldRate = async () => {
//       try {
//         const response = await axios.get(
//           "https://gold-prices-pakistan.p.rapidapi.com/live",
//           {
//             headers: {
//               "X-RapidAPI-Key": "YOUR_API_KEY",
//               "X-RapidAPI-Host": "gold-prices-pakistan.p.rapidapi.com",
//             },
//           },
//         );

//         const price = response.data["1 Tola"][0];
//         setRate(price.toLocaleString());
//       } catch (error) {
//         console.error("Error fetching gold rate:", error);
//         setRate("Unavailable");
//       }
//     };

//     fetchGoldRate(); // only once
//   }, []);

//   return (
//     <span className="text-yellow-600 font-semibold">1 Tola Gold: {rate}</span>
//   );
// }
