interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  containerClassName?: string;
  error?: string;
  touched?: boolean;
  prefix?: string;
}

export default function TextInput({
  id,
  label,
  containerClassName,
  error,
  touched,
  placeholder,
  prefix,
  ...props
}: TextInputProps) {
  // Truncate placeholder text if it's too long
  const truncatedPlaceholder = placeholder && placeholder.length > 20 
    ? placeholder.substring(0, 17) + "..." 
    : placeholder;

  return (
    <div className={containerClassName}>
      <label htmlFor={id} className="text-small text-text-primary font-medium mb-2 block">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-base font-normal pointer-events-none">
            {prefix}
          </div>
        )}
        <input
          className={`
            w-full h-12 ${prefix ? 'pl-8' : 'px-3'} py-3 
            bg-background border border-gray-200 
            rounded-lg 
            text-base font-normal
            placeholder:text-gray-400
            focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
            transition-all duration-200
            ${error && touched ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
          `}
          type="text"
          id={id}
          placeholder={truncatedPlaceholder}
          {...props}
        />
      </div>
      {error && touched && (
        <div className="text-red-500 text-xs mt-2 font-medium">{error}</div>
      )}
    </div>
  );
}
