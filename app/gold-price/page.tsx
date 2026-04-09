// "use client";

// import { useEffect, useState } from "react";

// type GoldData = { [unit: string]: number[] };

// const KARATS = ["24K", "22K", "21K", "18K", "14K"];

// export default function GoldPriceTable() {
//   const [goldData, setGoldData] = useState<GoldData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchGoldData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const res = await fetch(
//           "https://gold-prices-pakistan.p.rapidapi.com/live",
//           {
//             method: "GET",
//             headers: {
//               "X-RapidAPI-Key":
//                 "e36d20200fmsh05173501fb4e3b0p1e9b42jsn55f4f495e7ad",
//               "X-RapidAPI-Host": "gold-prices-pakistan.p.rapidapi.com",
//             },
//           },
//         );

//         const text = await res.text(); // get raw text first
//         if (!res.ok) throw new Error(`API Error: ${res.status} - ${text}`);

//         const data: GoldData = JSON.parse(text); // parse safely
//         setGoldData(data);
//       } catch (err: any) {
//         console.error("Error fetching gold rates:", err);
//         setError(err.message || "Failed to fetch gold prices");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGoldData();
//   }, []);

//   if (loading) return <p className="text-gray-600">Loading gold prices...</p>;
//   if (error) return <p className="text-red-500">{error}</p>;
//   if (!goldData) return <p className="text-red-500">No gold data available</p>;

//   return (
//     <div className="overflow-x-auto w-full max-w-6xl mx-auto my-6">
//       <h2 className="text-2xl font-semibold mb-4 text-gray-800">
//         Live Gold Prices
//       </h2>
//       <table className="min-w-full border border-gray-300 rounded-md overflow-hidden">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="border px-4 py-2 text-left">Unit / Karat</th>
//             {KARATS.map((karat) => (
//               <th key={karat} className="border px-4 py-2 text-right">
//                 {karat}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {Object.entries(goldData).map(([unit, prices]) => (
//             <tr key={unit} className="hover:bg-gray-50">
//               <td className="border px-4 py-2 font-medium">{unit}</td>
//               {KARATS.map((_, idx) => (
//                 <td key={idx} className="border px-4 py-2 text-right">
//                   {prices[idx] ? prices[idx].toLocaleString() : "-"}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
