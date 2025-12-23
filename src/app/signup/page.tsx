"use client";
import TextInput from "@/components/ui/form/TextInput";
import Dropdown from "@/components/ui/form/Dropdown";
import Button from "@/components/ui/global/Button";
import { Formik } from "formik";
import { SignupSchema } from "@/components/ui/form/schemas";
import ImageUploader from "@/components/ui/form/ImageUploader";

function SignupPage() {
  const initialValues = { 
    firstName: "", 
    lastName: "", 
    email: "", 
    hourlyRate: "", 
    dailyRate: "", 
    vehicleType: "",
    profilePicture: null as File | null,
    vehiclePicture: null as File | null
  };

  const vehicleOptions = [
    { value: "sedan", label: "Sedan" },
    { value: "suv", label: "SUV" },
    { value: "truck", label: "Truck" },
    { value: "van", label: "Van" },
    { value: "motorcycle", label: "Motorcycle" },
  ];
  return (
    <div className="container-premium py-8">
      <Formik
        initialValues={initialValues}
        validationSchema={SignupSchema}
        onSubmit={(values, { setSubmitting }) => {
          setTimeout(() => {
            alert(JSON.stringify(values, null, 2));
            setSubmitting(false);
          }, 400);
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
          setFieldValue,
          /* and other goodies */
        }) => (
          <div className="max-w-2xl mx-auto">
            <div className="card-premium">
              <section className="mb-8">
                <h1 className="title mb-4">Create your Pull-Up Driver Profile</h1>
                <p className="paragraph text-text-muted">
                  No middleman. No hidden fees. Just direct connection to more
                  clients.
                </p>
              </section>
              <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                  <ImageUploader
                    id="profilePicture"
                    label="Upload Profile Picture"
                    value={values.profilePicture}
                    onChange={(file) => {
                      setFieldValue('profilePicture', file);
                    }}
                    error={errors.profilePicture}
                    touched={touched.profilePicture}
                  />
                  <ImageUploader
                    id="vehiclePicture"
                    label="Upload Vehicle Picture"
                    value={values.vehiclePicture}
                    onChange={(file) => {
                      setFieldValue('vehiclePicture', file);
                    }}
                    error={errors.vehiclePicture}
                    touched={touched.vehiclePicture}
                  />
                  
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    id="firstName"
                    label="First Name"
                    placeholder="Enter your First Name"
                    value={values.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.firstName}
                    touched={touched.firstName}
                  />
                  <TextInput
                    id="lastName"
                    label="Last Name"
                    placeholder="Enter your Last Name"
                    value={values.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.lastName}
                    touched={touched.lastName}
                  />
                </div>
                <TextInput
                  id="email"
                  label="Email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  touched={touched.email}
                />
                <Dropdown
                  id="vehicleType"
                  label="Vehicle Type"
                  options={vehicleOptions}
                  placeholder="Select your vehicle type"
                  value={values.vehicleType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.vehicleType}
                  touched={touched.vehicleType}
                />
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    id="hourlyRate"
                    label="Hourly rate"
                    placeholder="0"
                    type="number"
                    prefix="$"
                    value={values.hourlyRate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.hourlyRate}
                    touched={touched.hourlyRate}
                  />
                  <TextInput
                    id="dailyRate"
                    label="Daily rate"
                    placeholder="0"
                    type="number"
                    prefix="$"
                    value={values.dailyRate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.dailyRate}
                    touched={touched.dailyRate}
                  />
                </div>

                <Button 
                  variant="primary" 
                  className="mt-8" 
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating Profile..." : "Signup"}
                </Button>
              </form>
            </div>
          </div>
        )}
      </Formik>
    </div>
  );
}

export default SignupPage;
