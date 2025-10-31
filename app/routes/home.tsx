import { Card, CardContent, CardFooter, CardHeader } from "~/components/ui/card";
import type { Route } from "./+types/home";
import AppLayout from "~/components/AppLayout";
import  packageInfo from '../../package.json'
import popularDishes from '../../data/popularDishes.json'

export function meta({}: Route.MetaArgs) {
  return [
    { title:  packageInfo.name },
    { name: "description", content: packageInfo.description }, 
  ];
}



export default function Home() {
  
  return (
    <AppLayout title={"Welcome to Aayale's"}>
     <div className="font-sans text-gray-800 m-5 w-fit">
      {/* Hero */}
      <section className="bg-cover bg-center flex flex-col items-center justify-center text-muted rounded-2xl min-w-5xl min-h-[25%] bg-[#588658]" style={{backgroundImage: "url('/hero.jpg')"}}>
        <h1 className="text-5xl font-bold mb-4">Tasty Carryout</h1>
        <p className="text-xl mb-6">Hot. Fresh. Fast.</p>
        <a href="/order" className="bg-red-600 px-6 py-3 rounded-lg text-white font-semibold">Order Now</a>
      </section>

      {/* Menu Preview */}
      <section className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Popular Dishes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {popularDishes.map(item => (
            <Card key={item.name} className="border rounded-2xl p-4 shadow-lg max-h-80 overflow-clip">
              <CardHeader className="text-center font-semibold">{item.name}</CardHeader>
              <CardContent>
                <h3 className="text-left max-h-20 min-h-20overflow-hidden text-ellipsis">{item.description}</h3>
                 {item.image && <img src={`/${item.image}`} alt={item.name} className="rounded-xl mb-3" />}
              </CardContent>
              <CardFooter>{`Price - ${item.price}`}</CardFooter>
            </Card>
          ))}
        </div>
        <a href="/menu" className="mt-8 inline-block text-red-600 font-semibold">View Full Menu →</a>
      </section>

      {/* Contact */}
      <section className="bg-gray-100 py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Visit Us</h2>
        <p>123 Main St, YourCity, USA</p>
        <p>Open 11am – 9pm Daily</p>
        <p>Call: (555) 123-4567</p>
      </section>
    </div>
    </AppLayout>
  );
}
