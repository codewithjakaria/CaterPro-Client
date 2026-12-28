import Image from "next/image";
import Link from "next/link";
import photo from "@/app/public/assets/bd_borhani_dessert_1798291145873.jpg";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="py-16 sm:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
        <Image
          src={photo}
          alt="A Bengali dessert and beverage spread"
          className="aspect-[4/3] w-full rounded-lg object-cover md:col-span-5 md:aspect-[4/5]"
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <div className="md:col-span-7">
          <p className="font-mono text-sm text-emerald-deep">404 · Page not found</p>
          <h1 className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            This table isn’t on the menu.
          </h1>
          <p className="mt-4 max-w-lg leading-7 text-ink-secondary">
            The page may have moved or the address may be incorrect. Head home or explore catering packages.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="ui-button ui-button--primary">Back to home</Link>
            <Link href="/packages" className="ui-button ui-button--secondary">Browse menus</Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
