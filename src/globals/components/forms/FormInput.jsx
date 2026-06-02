import { Controller } from 'react-hook-form';
import Input from '../ui/Input';
const FormInput = ({ name, control, label, required = false, error, type, ...props }) => (<Controller name={name} control={control} render={({ field, fieldState }) => (<Input {...field} label={label} required={required} error={fieldState.error?.message ?? error} type={type} {...props}/>)}/>);
export default FormInput;
