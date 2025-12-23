import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

function CustomPhoneInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (phone: string) => void;
}) {
  return (
    <div className="w-full space-element">
      <label className="text-xs text-text-primary inline-block mb-2">
        Enter your mobile phone number
      </label>
      <PhoneInput
        country={"us"}
        value={value}
        onChange={onChange}
        inputClass="!w-full !h-12 !pl-20 !pr-4 !py-3 !border !border-gray-100 !rounded-lg !text-base  !font-normal focus:!border-primary focus:!ring-1 focus:!ring-primary/30 !transition-all !duration-200"
        buttonClass="!bg-[#FBF9FC] !border !border-gray-100 !border-r-0 !rounded-l-lg !h-10 ml-1 mt-1 !px-3 !w-16 hover:!border-primary !transition-all !duration-200"
        autocompleteSearch
        containerClass="!w-full"
        placeholder=""
        inputStyle={{
          backgroundColor: '#FBF9FC',
          paddingLeft: '80px',
          paddingRight: '16px'
        }}
      />
    </div>
  );
}

export default CustomPhoneInput;
