import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Nextjs Starter Frontend",
  description: "Learn more about the Next.js starter template",
};

const AboutPage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">About</h1>
        <h2 className="text-3xl">Learn more about NSP App</h2>
      </div>
    </section>
  );
};

export default AboutPage;
