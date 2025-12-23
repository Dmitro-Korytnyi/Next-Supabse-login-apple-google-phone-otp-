import MobileInfoSection from "@/components/landing/MobileInfoSection";
import WhyJoinSection from "@/components/landing/WhyJoinSection";

export default async function Home() {
  return (
    <div className="container-premium">
      <section className="">
        <h1 className="title mb-4">
          Create your Pull-Up <br />
          Driver profile
        </h1>
        <ul className="flex gap-1 subtitle mb-4">
          <li>Get Seen</li>
          <li className="before:content-['•'] before:text-primary before:mr-1">Get booked</li>
          <li className="before:content-['•'] before:text-primary before:mr-1">Get tipped</li>
        </ul>
        <p className="text-small">
          With your free profile, every rider scan helps you grow. No middleman.
          No hidden fees. Just direct connection to more clients.
        </p>
      </section>
      <MobileInfoSection />
      <WhyJoinSection />
    </div>
  );
}
