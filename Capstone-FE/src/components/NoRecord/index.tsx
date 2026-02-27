import empty from '@/assets/images/empty.png';

const NoRecord = () => {
  return (
    <div style={{ background: 'none', padding: '2.4rem 0', textAlign: 'center' }}>
      <img
        style={{ width: '12rem' }}
        src={empty}
      />
      <p style={{ color: '#AAA', fontWeight: 300, fontSize: '1.2rem' }}>
        Không có dữ liệu
      </p>
    </div>
  );
};

export default NoRecord;
