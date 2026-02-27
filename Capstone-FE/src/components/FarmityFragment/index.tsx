import { Fragment } from 'react';

const FarmityFragment = (props: any) => {
  return <Fragment key={props.key}>{props.children}</Fragment>;
};
export default FarmityFragment;
