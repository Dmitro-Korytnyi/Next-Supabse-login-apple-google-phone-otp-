import * as yup from 'yup';

export const SignupSchema = yup.object({
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces'),
    
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces'),
    
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
    
  vehicleType: yup
    .string()
    .required('Please select a vehicle type')
    .oneOf(['sedan', 'suv', 'truck', 'van', 'motorcycle'], 'Please select a valid vehicle type'),
    
  hourlyRate: yup
    .string()
    .required('Hourly rate is required')
    .test('is-number', 'Hourly rate must be a valid number', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return !isNaN(num) && num >= 0;
    })
    .test('min-rate', 'Hourly rate must be at least $1', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return num >= 1;
    })
    .test('max-rate', 'Hourly rate must be less than $1000', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return num <= 1000;
    }),
    
  dailyRate: yup
    .string()
    .required('Daily rate is required')
    .test('is-number', 'Daily rate must be a valid number', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return !isNaN(num) && num >= 0;
    })
    .test('min-rate', 'Daily rate must be at least $10', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return num >= 10;
    })
    .test('max-rate', 'Daily rate must be less than $5000', (value) => {
      if (!value) return false;
      const num = parseFloat(value);
      return num <= 5000;
    })
    .test('daily-vs-hourly', 'Daily rate should be reasonable compared to hourly rate', function(value) {
      const { hourlyRate } = this.parent;
      if (!value || !hourlyRate) return true;
      
      const daily = parseFloat(value);
      const hourly = parseFloat(hourlyRate);
      
      // Daily rate should be at least 4x hourly rate (assuming 4-8 hour days)
      // and not more than 12x hourly rate (assuming 12 hour days)
      return daily >= hourly * 4 && daily <= hourly * 12;
    })
});