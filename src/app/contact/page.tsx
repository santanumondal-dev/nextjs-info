import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Nextjs Starter Frontend",
  description: "Get in touch with the Next.js starter template team",
};

const ContactPage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">Contact</h1>
        <h2 className="text-3xl">Get in touch with us</h2>
      </div>
    </section>
  );
};

export default ContactPage;
