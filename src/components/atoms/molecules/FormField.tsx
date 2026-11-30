import TextField, {
  type TextFieldProps,
} from "@mui/material/TextField";

export function FormField(props: TextFieldProps) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      {...props}
    />
  );
}