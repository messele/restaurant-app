import { Card, CardContent } from "~/components/ui/card";
import type { Route } from "./+types/home";
import AppLayout from "~/components/AppLayout";
import  packageInfo from '../../package.json'

export function meta({}: Route.MetaArgs) {
  return [
    { title:  packageInfo.name },
    { name: "description", content: packageInfo.description }, 
  ];
}

export default function Home() {
  
  return (
    <AppLayout title={"Welcome to my Restaurant"}>
      <Card><CardContent className="w-full text-center text-xl">Order Now</CardContent></Card>
    </AppLayout>
  );
}
