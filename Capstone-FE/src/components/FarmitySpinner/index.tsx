import classNames from 'classnames/bind';

import styles from './FarmitySpinner.module.scss';

const cx = classNames.bind(styles);

const FarmitySpinner = () => {
  return (
    <div
      id='spinner'
      className={cx('spinner-wrapper', 'show')}
    >
      <div className={cx('spinner-item', 'spinner-border')}>
        <span className='sr-only'>Loading...</span>
      </div>
    </div>
  );
};

export default FarmitySpinner;
