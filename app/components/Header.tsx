import { Link, NavLink } from "react-router";
import { NavigationMenu } from "@radix-ui/react-navigation-menu";
import { NavigationMenuItem, NavigationMenuList } from "./ui/navigation-menu";

export default function Header() {

  return (
    <div className="flex w-full">
    
      <div className="logo w-full flex min-h-8 px-5 py-2 my-4 text-center">
        <Link className="text-center m-auto ml-0 text-slate-400 p4 bg-accent" to="/">Cool Restaurant</Link>
      </div>
     <NavigationMenu className="m-auto">
      <NavigationMenuList>
        {MENU_ITEMS.map(item => 
          <NavigationMenuItem key={item.path}>
            <NavLink className={`hover:text-blue-400 p-2`} to={item.path}>{item.label}</NavLink>
          </NavigationMenuItem>
        )}
      </NavigationMenuList>
     </NavigationMenu>
    </div>
  );
}

const MENU_ITEMS = [
  {
    path: "/",
    label: "Home",
  }
]