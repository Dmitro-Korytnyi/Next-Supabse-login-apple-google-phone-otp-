import JoinPoint from "../ui/landing/JoinPoint";
import Image from "next/image";

export default function WhyJoinSection() {
  return (
    <section className="mb-8">
      <h2 className="title2 mb-6" style={{ fontWeight: 600 }}>
        Why Join Pull-Up?
      </h2>
      <div className="flex flex-col gap-6">
        <JoinPoint
          title="More Riders, More Regulars"
          description="Show up where riders search - and get booked again and again."
          Icon={
            <Image
              src="/icons/StarPeople.svg"
              alt="user"
              width={34}
              height={34}
            />
          }
          size="xl"
        />
        <JoinPoint
          title="Keep 100% + Earn Tips"
          description="CashApp/Venmo/Zelle your money, no cut taken"
          Icon={
            <Image
              src="/icons/cashIcon.svg"
              alt="user"
              width={34}
              height={34}
            />
          }
          size="xl"
        />
        <JoinPoint
          title="Citywide Visibility"
          description="One QR code = endless scans across NYC"
          Icon={
            <Image
              src="/icons/BuildingIcon.svg"
              alt="user"
              width={34}
              height={34}
            />
          }
          size="xl"
        />
      </div>
    </section>
  );
}
