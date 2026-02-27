import { FormGroup, FormGroupProps } from 'reactstrap';

const FarmityFromGroup = ({ children, ...restProps }: FormGroupProps) => {
  return (
    <>
      <FormGroup
        row
        {...restProps}
      >
        {children}
      </FormGroup>
    </>
  );
};
export default FarmityFromGroup;
