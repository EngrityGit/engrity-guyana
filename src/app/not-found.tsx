import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Section className="py-28 md:py-40">
      <Container className="text-center">
        <p className="text-8xl font-extrabold text-tint md:text-9xl">404</p>
        <h1 className="text-h1 mt-4">This page could not be found</h1>
        <p className="text-lead mx-auto mt-5 max-w-xl">The page may have moved or the link may be incorrect. Try one of these instead.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">Back to home</Button>
          <Button href="/contact" size="lg" variant="outline">Contact us</Button>
        </div>
      </Container>
    </Section>
  );
}
