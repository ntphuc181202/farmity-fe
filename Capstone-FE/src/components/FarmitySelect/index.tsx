import { StateManagerProps } from 'node_modules/react-select/dist/declarations/src/useStateManager';
import { forwardRef } from 'react';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import ClipLoader from 'react-spinners/ClipLoader';

interface FarmitySelectTypes extends StateManagerProps {
  isCreatable?: boolean;
  isLoading?: boolean;
}

const FarmitySelect = forwardRef<HTMLDivElement, FarmitySelectTypes>(
  ({ isCreatable = false, isLoading = false, ...props }, ref) => {
    const customStyles = {
      control: (base: any, state: any) => ({
        ...base,
        borderWidth: '0.1rem',
        borderRadius: '0.7rem',
        borderColor: state.isFocused ? '#98b9c8' : '#cccccc',
        boxShadow: state.isFocused ? '0 0 0 0.25rem #bbdeee' : 'none',
        '&:hover': {
          borderColor: '#bbdeee',
          boxShadow: '0 0 0 0.25rem #bbdeee'
        },
        cursor: 'pointer',
        fontSize: '1.6rem'
      }),
      option: (base: any, state: any) => ({
        ...base,
        backgroundColor:
          (state.isSelected ? '#61b2db' : '') || state.isFocused ? '#61b2db' : '',
        cursor: 'pointer',
        color: 'var(--text-title-color)'
      })
    };

    return (
      <div
        style={{ position: 'relative' }}
        ref={ref}
      >
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              top: '60%',
              right: '3rem',
              transform: 'translate(-50%, -50%)',
              zIndex: 99
            }}
          >
            <ClipLoader
              color='#1976d2'
              size={24}
            />
          </div>
        )}
        {isCreatable ? (
          <CreatableSelect
            isClearable
            styles={customStyles}
            isDisabled={isLoading}
            {...props}
          />
        ) : (
          <Select
            styles={customStyles}
            isDisabled={isLoading}
            {...props}
          />
        )}
      </div>
    );
  }
);

export default FarmitySelect;
