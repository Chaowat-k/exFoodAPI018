import Image from "next/image"

interface MenuItem {
  id: string
  img: string
  name: string
  price: number
  country: string
  dsc: string
  rate: number
}

interface MenuProps {
  menu: MenuItem
}

const MenuCard = ({ menu }: MenuProps) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-center p-4 bg-gray-100">
        <Image src={menu.img} alt={menu.name} width={200} height={200} className="object-contain" />
      </div>
      <div className="flex flex-col h-full p-4 text-center">
        <h2 className="font-semibold text-lg mb-2">{menu.name}</h2>
        <p className="text-sm ">{menu.dsc}</p>
        <p className="text-xl text-amber-500">⭐ {menu.rate} ⭐</p>
        <p className="text-sm mb-2 font-bold">Contry: {menu.country}</p>
        <p className="text-xl font-bold text-red-500 mb-4">${menu.price}</p>
        <button className="mt-auto w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Add to Cart</button>
      </div>
    </div>
  )
}

export default MenuCard