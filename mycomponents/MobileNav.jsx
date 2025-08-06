import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Trophy, Menu, X } from "lucide-react"; 

function MobileNav() {
  return (
  <Accordion type="single" className=' sticky top-0' collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger headerClassName="bg-black/20 backdrop-blur p-5">Nigerian Excellence Awards</AccordionTrigger>
    <hr />
    <AccordionContent className={`bg-black/20 backdrop-blur p-5`}>
      <div className="flex flex-col gap-y-5">
        <Link href='/' className="text-[16px] font-[600]">Home</Link>
        <Link href='/' className="text-[16px] font-[600]">Vote Now</Link>
        <Link href='/' className="text-[16px] font-[600]">Nominees</Link>
        <Link href='/' className="text-[16px] font-[600]">Register</Link>
        <Link href='/' className="outline-0 text-center py-3 rounded bg-white">Dashboard</Link>
        <Link href='/'  className="outline-0 text-center py-3 rounded bg-blue-950 text-white">Join as Nominee</Link>
      </div>
    </AccordionContent>
  </AccordionItem>
</Accordion>

  );
}

export default MobileNav;
