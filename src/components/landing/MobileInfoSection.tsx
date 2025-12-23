"use client";
import { useState } from "react";
import CustomPhoneInput from "../ui/global/PhoneInput";
import { LockKeyhole } from "lucide-react";
import Button from "../ui/global/Button";
import { useRouter } from "next/navigation";
import Image from "next/image";

function MobileInfoSection() {
  const [phone, setPhone] = useState("");
  const router = useRouter();
  return (
    <section className="space-component">
      <CustomPhoneInput value={phone} onChange={setPhone} />
      <div className="space-element">
        <p className="text-xs leading-normal mb-3 text-primary-light">
          By clicking &quot;Submit;&quot; you agree to the Pull-Up Terms of
          Service and acknowledge that you have read our Privacy Policy.
        </p>
        <p className="text-xs leading-normal text-primary-light">
          By providing your phone number and clicking &quot;Submit;&quot; you
          consent to receive text messages from Pull-Up, Text messages may be
          auto dialed and data rates may apply. The frequency of text messages
          varies.
        </p>
      </div>
      <Button
        // disabled={!phone}
        variant="primary"
        onClick={() => {
          router.replace("/signup");
        }}
        className="flex items-center justify-center space-element w-full !font-normal !my-6"
      >
        <Image
          src="/icons/ic_baseline-lock.svg"
          alt="lock-keyhole"
          width={14}
          height={14}
          className="mr-2"
        />
        Submit
      </Button>
    </section>
  );
}

export default MobileInfoSection;
