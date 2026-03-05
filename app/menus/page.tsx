import MenuCard from "./MenuCard"

interface MenuItem {
  id: string
  img: string
  name: string
  price: number
  country: string
  dsc: string
  rate: number
}

const MenuPage = async () => {

  const res = await fetch("https://free-food-menus-api-two.vercel.app/steaks")
  const menus: MenuItem[] = await res.json()

  return (
    <div className="mt-15 max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Steak Menu</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {menus.map((menu: MenuItem) => (<MenuCard key={menu.id} menu={menu}/>))}
      </div>
    </div>
  )
}

export default MenuPage