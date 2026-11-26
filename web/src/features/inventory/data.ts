export type InventoryKind = "cars" | "trucks" | "machinery" | "spare-parts";
export type InventoryItem = { id: string; title: string; kind: InventoryKind; stock: string; year?: number; make: string; model: string; price?: number; currency: string; status: "Available" | "Reserved" | "Sold"; featured?: boolean; facts: string[]; tone: string };

export const inventory: InventoryItem[] = [
  { id:"st-fic-1001", title:"Toyota Land Cruiser GX", kind:"cars", stock:"ST-FIC-1001", year:2022, make:"Toyota", model:"Land Cruiser", price:48500, currency:"USD", status:"Available", featured:true, facts:["42,000 km","Automatic","Petrol"], tone:"from-slate-700 to-slate-950" },
  { id:"st-fic-1002", title:"Nissan X-Trail Premium", kind:"cars", stock:"ST-FIC-1002", year:2021, make:"Nissan", model:"X-Trail", price:28750, currency:"USD", status:"Reserved", facts:["35,200 km","Automatic","Hybrid"], tone:"from-blue-600 to-slate-900" },
  { id:"st-fic-1003", title:"Honda Civic RS", kind:"cars", stock:"ST-FIC-1003", year:2020, make:"Honda", model:"Civic", price:22100, currency:"USD", status:"Available", facts:["51,800 km","Automatic","Petrol"], tone:"from-red-600 to-slate-900" },
  { id:"st-fic-2001", title:"Isuzu Forward Freezer Truck", kind:"trucks", stock:"ST-FIC-2001", year:2019, make:"Isuzu", model:"Forward", currency:"USD", status:"Available", featured:true, facts:["Freezer body","Manual","Diesel"], tone:"from-cyan-600 to-slate-900" },
  { id:"st-fic-2002", title:"Hino 500 Cargo Truck", kind:"trucks", stock:"ST-FIC-2002", year:2018, make:"Hino", model:"500", price:39500, currency:"USD", status:"Available", facts:["6×2 axle","Manual","Diesel"], tone:"from-emerald-600 to-slate-900" },
  { id:"st-fic-3001", title:"Komatsu PC200 Excavator", kind:"machinery", stock:"ST-FIC-3001", year:2017, make:"Komatsu", model:"PC200", price:68000, currency:"USD", status:"Available", featured:true, facts:["6,240 hours","Crawler","Diesel"], tone:"from-amber-500 to-stone-900" },
  { id:"st-fic-3002", title:"CAT 950 Wheel Loader", kind:"machinery", stock:"ST-FIC-3002", year:2016, make:"Caterpillar", model:"950", currency:"USD", status:"Sold", facts:["8,100 hours","Wheel loader","Diesel"], tone:"from-yellow-500 to-slate-900" },
  { id:"st-fic-4001", title:"Bosch Brake Pad Set", kind:"spare-parts", stock:"ST-FIC-4001", make:"Bosch", model:"BP-420", price:145, currency:"USD", status:"Available", facts:["New","Front axle","In stock"], tone:"from-indigo-600 to-slate-900" },
  { id:"st-fic-4002", title:"Denso Alternator Assembly", kind:"spare-parts", stock:"ST-FIC-4002", make:"Denso", model:"ALT-180", price:410, currency:"USD", status:"Available", facts:["Reconditioned","12V","In stock"], tone:"from-violet-600 to-slate-900" }
];

export const categoryContent: Record<InventoryKind,{ title:string; eyebrow:string; description:string }> = {
  cars:{ title:"Cars", eyebrow:"Passenger inventory", description:"Browse reliable daily drivers, premium SUVs, and performance vehicles selected for export." },
  trucks:{ title:"Commercial trucks", eyebrow:"Built for business", description:"Explore cargo, freezer, box, and specialist trucks with clear configurations and stock status." },
  machinery:{ title:"Heavy machinery", eyebrow:"Ready for the jobsite", description:"Find excavators, loaders, and industrial equipment with operating details that matter." },
  "spare-parts":{ title:"Spare parts", eyebrow:"Parts and accessories", description:"Source quality new and reconditioned components with compatibility and availability information." }
};
