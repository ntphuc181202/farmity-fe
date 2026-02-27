'use client';

import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import styles from './Toast.module.scss';
import classNames from 'classnames/bind';
import { createContext, useCallback, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faCircleInfo,
  faTriangleExclamation,
  faXmark
} from '@fortawesome/free-solid-svg-icons';

const cx = classNames.bind(styles);

type ToastContextType = {
  showSuccess: (message: string, description?: string) => void;
  showError: (message: string, description?: string) => void;
  showWarning: (message: string, description?: string) => void;
  showInfo: (message: string, description?: string) => void;
};

const ToastContext = createContext<ToastContextType>({
  showSuccess: () => {},
  showError: () => {},
  showWarning: () => {},
  showInfo: () => {}
});

import { ReactNode } from 'react';

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const showSuccess = useCallback((message: string, description?: string) => {
    toast.success(
      <div className={cx('toastMessage')}>
        <div>{message || 'Thành công!'}</div>
        {description && <p className={cx('toastDescription')}>{description}</p>}
      </div>,
      {
        className: cx('toast', 'success'),
        icon: (
          <div className={cx('toastIcon')}>
            <FontAwesomeIcon icon={faCheck} />
          </div>
        )
      }
    );
  }, []);

  const showError = useCallback((message: string, description?: string) => {
    toast.error(
      <div className={cx('toastMessage')}>
        <div>{message || 'Thất bại!'}</div>
        {description && <p className={cx('toastDescription')}>{description}</p>}
      </div>,
      {
        className: cx('toast', 'error'),
        icon: (
          <div className={cx('toastIcon')}>
            <FontAwesomeIcon icon={faXmark} />
          </div>
        )
      }
    );
  }, []);

  const showWarning = useCallback((message: string, description?: string) => {
    toast.warn(
      <div className={cx('toastMessage')}>
        <div>{message || 'Thông báo!'}</div>
        {description && <p className={cx('toastDescription')}>{description}</p>}
      </div>,
      {
        className: cx('toast', 'warning'),
        icon: (
          <div className={cx('toastIcon')}>
            <FontAwesomeIcon icon={faTriangleExclamation} />
          </div>
        )
      }
    );
  }, []);

  const showInfo = useCallback((message: string, description?: string) => {
    toast.info(
      <div className={cx('toastMessage')}>
        <div>{message || 'Thông tin thêm!'}</div>
        {description && <p className={cx('toastDescription')}>{description}</p>}
      </div>,
      {
        className: cx('toast', 'info'),
        icon: (
          <div className={cx('toastIcon')}>
            <FontAwesomeIcon icon={faCircleInfo} />
          </div>
        )
      }
    );
  }, []);

  return (
    <div className={cx('toastContainer')}>
      <ToastContext.Provider value={{ showSuccess, showError, showWarning, showInfo }}>
        {children}
        <ToastContainer
          position='top-right'
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme='dark'
          transition={Bounce}
          progressClassName={cx('progressBar')}
        />
      </ToastContext.Provider>
    </div>
  );
};

export const useToast = () => useContext(ToastContext);
