import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Nextjs Starter Frontend",
  description: "Explore the services offered by the Next.js starter template",
};

const ServicePage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">Services</h1>
        <h2 className="text-3xl">Explore what we offer</h2>
      </div>
    </section>
  );
};

export default ServicePage;
