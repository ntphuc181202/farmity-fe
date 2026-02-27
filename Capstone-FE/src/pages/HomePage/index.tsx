import classNames from 'classnames/bind';
import { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaLongArrowAltUp,
  FaRegCalendarAlt,
  FaRegNewspaper,
  FaTwitter
} from 'react-icons/fa';
import { FaUserGear } from 'react-icons/fa6';
import { Label } from 'reactstrap';
import { TbMessageReport, TbReportSearch } from 'react-icons/tb';
import {
  MdLogin,
  MdOutlineEditCalendar,
  MdOutlineManageSearch,
  MdOutlinePayments
} from 'react-icons/md';
import { BiSupport } from 'react-icons/bi';
import { SiManageiq } from 'react-icons/si';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import FarmitySpinner from '@/components/FarmitySpinner';
import AboutImage from '@/assets/images/Homepage/About/heroImage.jpg';
import HeroImage from '@/assets/images/Layout/Navbar/hero.jpg';
import AvatarImage from '@/assets/images/Homepage/avatar-test.jpg';
import FarmityButton from '@/components/FarmityButton';
import FarmityInput from '@/components/FarmityInput';
import styles from './HomePage.module.scss';

const cx = classNames.bind(styles);
const HomePage = () => {
  const listComment = [
    {
      avatar: AvatarImage,
      name: 'Nguyễn Hồng Thắm',
      location: 'Hà Nội, Việt Nam',
      feedback:
        'Hệ thống giúp tôi dễ dàng quản lý thông tin học sinh và giáo viên. Tiện lợi và tiết kiệm thời gian.'
    },
    {
      avatar: AvatarImage,
      name: 'Đào Hải Yến',
      location: 'Đà Nẵng, Việt Nam',
      feedback:
        'Trang web hỗ trợ quản lý thời khóa biểu và điểm danh rất hiệu quả. Rất hài lòng với trải nghiệm!'
    },
    {
      avatar: AvatarImage,
      name: 'Trịnh Yến Như',
      location: 'TP. Hồ Chí Minh, Việt Nam',
      feedback:
        'Tôi đã tiết kiệm rất nhiều thời gian nhờ hệ thống báo cáo thông minh. Quản lý trường học giờ đây thật dễ dàng.'
    },
    {
      avatar: AvatarImage,
      name: 'Tăng Trung Lộc',
      location: 'Cần Thơ, Việt Nam',
      feedback:
        'Hệ thống rất trực quan và dễ sử dụng. Đặc biệt hữu ích trong việc quản lý học sinh và giáo viên.'
    }
  ];

  const settings = {
    autoplay: true,
    autoplaySpeed: 2000,
    dots: true,
    centerMode: true,
    centerPadding: '2.4rem',
    slidesToShow: 3,
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  // useEffect -------------------------------------------------------------------------------------------------
  // Scroll top
  const [isScrollTop, setIsScrollTop] = useState(false);

  // useEffect -------------------------------------------------------------------------------------------------
  // Scroll top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 45) {
        setIsScrollTop(true);
      } else {
        setIsScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Spinner
  useEffect(() => {
    const spinner = setTimeout(() => {
      const spinnerElement = document.getElementById('spinner');
      if (spinnerElement) {
        spinnerElement.classList.remove('show');
      }
    }, 1);
    return () => clearTimeout(spinner);
  }, []);

  // Event -----------------------------------------------------------------------------------------------------
  //Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Spinner Start */}
      <FarmitySpinner />
      {/* Spinner End */}

      {/* About Start */}
      <div className={cx('container-about-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          <div className={cx('row g-5')}>
            {/* About image  */}
            <div className={cx('about-img-wrapper', 'col-lg-6')}>
              <div className={cx('about-img-container')}>
                <img
                  className={cx('about-img')}
                  src={AboutImage}
                  alt='about-img'
                />
              </div>
            </div>

            {/* About content  */}
            <div className={cx('col-lg-6')}>
              <h6 className={cx('section-title', 'text-start', 'pe-3 font-Nunito')}>
                Thông tin
              </h6>
              <h1 className={cx('section-sub-title', 'mb-4 font-Nunito')}>
                Chào mừng đến với{' '}
                <span
                  style={{
                    color: 'var(--primary)'
                  }}
                >
                  FARMITY
                </span>
              </h1>
              <p className={cx('mb-5')}>
                Chúng tôi tự hào mang đến một nền tảng trực tuyến hiện đại, giúp các
                trường học dễ dàng quản lý toàn bộ thông tin và hoạt động giảng dạy. Với
                FARMITY, giáo viên và nhà quản lý có thể tập trung vào việc cải thiện chất
                lượng giáo dục trong khi các công việc quản lý trở nên đơn giản hơn bao
                giờ hết.
              </p>
              <h1
                className={cx('mb-4')}
                style={{ fontSize: '2rem', fontWeight: '600', color: '#4c5050' }}
              >
                Dịch Vụ Của Chúng Tôi:
              </h1>
              <div className={cx('row')}>
                <div className={cx('about-us-item', 'col-sm-6 mb-5')}>
                  <FaArrowRight className={cx('about-us-arrow-icon', 'me-3')} />
                  <p>
                    <span style={{ fontWeight: '600', color: '#4c5050' }}>
                      Quản Lý Điểm Số Dễ Dàng:
                    </span>{' '}
                    Lưu trữ, cập nhật và theo dõi điểm số học sinh một cách chính xác và
                    nhanh chóng.
                  </p>
                </div>

                <div className={cx('about-us-item', 'col-sm-6 mb-5')}>
                  <FaArrowRight className={cx('about-us-arrow-icon', 'me-3')} />
                  <p>
                    <span style={{ fontWeight: '600', color: '#4c5050' }}>
                      Điểm Danh Thông Minh:
                    </span>{' '}
                    Ghi nhận tình trạng chuyên cần của học sinh và theo dõi mọi thay đổi
                    trong thời gian thực.
                  </p>
                </div>

                <div className={cx('about-us-item', 'col-sm-6 mb-5')}>
                  <FaArrowRight className={cx('about-us-arrow-icon', 'me-3')} />
                  <p>
                    <span style={{ fontWeight: '600', color: '#4c5050' }}>
                      Tạo Thời Khóa Biểu:
                    </span>{' '}
                    Thiết kế thời khóa biểu linh hoạt, tự động phân bổ lịch học và phòng
                    học một cách hiệu quả.
                  </p>
                </div>

                <div className={cx('about-us-item', 'col-sm-6 mb-5')}>
                  <FaArrowRight className={cx('about-us-arrow-icon', 'me-3')} />
                  <p>
                    <span style={{ fontWeight: '600', color: '#4c5050' }}>
                      Hỗ Trợ 24/7:
                    </span>{' '}
                    Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ mọi lúc để đảm bảo hệ thống
                    hoạt động thông suốt.
                  </p>
                </div>

                <div className={cx('mt-4')}>
                  <h2
                    className={cx('mb-0')}
                    style={{ color: '#4c5050' }}
                  >
                    Tại {''}
                    <span
                      style={{
                        color: 'var(--primary)',
                        fontWeight: 600
                      }}
                    >
                      FARMITY
                    </span>
                    , chúng tôi cam kết tạo ra một môi trường quản lý tiện lợi, hiện đại
                    và tin cậy cho các trường học. Hãy cùng nhau nâng cao chất lượng giáo
                    dục ngay hôm nay!
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Service Start */}
      <div className={cx('container-service-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          {/* Service item title  */}
          <div className={cx('text-center')}>
            <h6
              className={cx(
                'section-title',
                'text-center text-uppercase px-3 font-Nunito'
              )}
            >
              Dịch vụ
            </h6>
            <h1 className={cx('section-sub-title', 'mb-5 font-Nunito')}>
              Các dịch vụ của chúng tôi
            </h1>
          </div>

          {/* Service item list  */}
          <div className={cx('row g-4')}>
            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <FaUserGear className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Quản Lý Tài Khoản
                  </h5>
                  <p>
                    Mỗi giáo viên và học sinh được cấp tài khoản riêng để truy cập và sử
                    dụng hệ thống.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <MdOutlineManageSearch className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Theo Dõi Điểm Số
                  </h5>
                  <p>
                    Cập nhật, quản lý và xem báo cáo điểm số học sinh một cách nhanh
                    chóng, chính xác.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <FaRegCalendarAlt className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Quản Lý Lịch Học
                  </h5>
                  <p>
                    Tạo và quản lý thời khóa biểu, phân công giảng dạy và sắp xếp lớp học
                    dễ dàng.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <MdOutlineEditCalendar className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Điểm Danh Trực Tuyến
                  </h5>
                  <p>Ghi nhận tình trạng chuyên cần của học sinh theo thời gian thực.</p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <FaRegNewspaper className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Thông Báo Tức Thì
                  </h5>
                  <p>
                    Gửi thông báo quan trọng đến học sinh, giáo viên và phụ huynh qua hệ
                    thống.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <MdOutlinePayments className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Thanh Toán Học Phí
                  </h5>
                  <p>
                    Hỗ trợ thanh toán học phí an toàn qua các nền tảng trực tuyến như
                    MoMo, ZaloPay và thẻ tín dụng.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <TbMessageReport className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Báo Cáo Trực Quan
                  </h5>
                  <p>
                    Cung cấp báo cáo chi tiết về tình hình học tập và hoạt động của từng
                    lớp học.
                  </p>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-3 col-sm-6')}>
              <div className={cx('service-item', 'rounded pt-3')}>
                <div className={cx('p-4')}>
                  <BiSupport className={cx('service-icon', 'mb-4')} />
                  <h5 className={cx('service-item-title', 'mb-3 font-Nunito')}>
                    Hỗ Trợ 24/7
                  </h5>
                  <p>
                    Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ mọi lúc để đảm bảo hệ thống
                    hoạt động hiệu quả.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service End */}

      {/* Feature Start */}
      <div className={cx('container-feature-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          <div className={cx('text-center')}>
            <div className={cx('d-flex justify-content-center')}>
              <h6
                className={cx(
                  'section-title',
                  'text-center text-uppercase px-3 font-Nunito'
                )}
              >
                Đặc trưng
              </h6>
            </div>
            <h1 className={cx('section-sub-title', 'mb-5 font-Nunito')}>
              Tính năng đặc trưng
            </h1>
          </div>

          {/* Feature image  */}
          <div className={cx('row g-3')}>
            <div className={cx('col-lg-7 col-md-6')}>
              <div className={cx('row g-3')}>
                <div className={cx('col-lg-12 col-md-12')}>
                  <div className={cx('feature-img-wrapper')}>
                    <img
                      className={cx('img-fluid')}
                      src={HeroImage}
                      alt=''
                    />

                    <div className={cx('feature-img-text', 'm-3 py-1 px-2')}>
                      Quản lí thời khóa biểu
                    </div>
                  </div>
                </div>

                <div className={cx('col-lg-6 col-md-12')}>
                  <div className={cx('feature-img-wrapper')}>
                    <img
                      className={cx('img-fluid')}
                      src={HeroImage}
                      alt=''
                    />

                    <div className={cx('feature-img-text', 'm-3 py-1 px-2')}>
                      Quản lí học sinh
                    </div>
                  </div>
                </div>

                <div className={cx('col-lg-6 col-md-12')}>
                  <div className={cx('feature-img-wrapper')}>
                    <img
                      className={cx('img-fluid')}
                      src={HeroImage}
                      alt=''
                    />

                    <div className={cx('feature-img-text', 'm-3 py-1 px-2')}>
                      Quản lí lớp học
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={cx('col-lg-5 col-md-6')}>
              <div className={cx('feature-img-wrapper', 'h-100')}>
                <img
                  className={cx(
                    'img-fluid position-absolute w-100 h-100 object-fit-cover'
                  )}
                  src={HeroImage}
                  alt=''
                />

                <div className={cx('feature-img-text', 'm-3 py-1 px-2')}>
                  Quản lí điểm danh
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Feature End */}

      {/* Mail Start */}
      <div className={cx('container-mail-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          <div className={cx('mail-content')}>
            <div className={cx('row g-5 align-items-center')}>
              {/* Mail section content  */}
              <div className={cx('col-md-6')}>
                <h6 className={cx('mail-section-title', 'font-Nunito')}>
                  Quản Lý Lịch Học
                </h6>
                <h1 className={cx('mail-section-sub-title', 'font-Nunito')}>
                  Tạo và Quản Lý Thời Khóa Biểu
                </h1>
                <p className={cx('mail-section-text')}>
                  Bạn có thể dễ dàng tạo, điều chỉnh và cập nhật thời khóa biểu một cách
                  nhanh chóng trên hệ thống của chúng tôi. Mọi thông tin về lịch học sẽ
                  được sắp xếp chi tiết và khoa học, giúp học sinh, giáo viên và nhà
                  trường theo dõi thuận tiện nhất.
                </p>
                <p className={cx('mail-section-text')}>
                  Tạo thời khóa biểu phù hợp với nhu cầu của từng khối lớp, từng môn học
                  và giáo viên. Hãy yên tâm vì hệ thống luôn đảm bảo thông tin chính xác
                  và hỗ trợ quản lý thời gian hiệu quả cho mọi hoạt động giảng dạy.
                </p>
              </div>

              {/* Mail send information  */}
              <div className={cx('col-md-6')}>
                <h1 className='text-white mb-4'>Gửi thông tin</h1>
                <form>
                  <div className={cx('row g-3')}>
                    {/* Name */}
                    <div className={cx('col-md-6')}>
                      <Label className={cx('mail-section-input-label', 'font-Nunito')}>
                        Họ & Tên *
                      </Label>
                      <div>
                        <FarmityInput
                          type='text'
                          className={cx('mail-section-input')}
                          name={''}
                        />
                      </div>
                    </div>

                    {/* Mail  */}
                    <div className={cx('col-md-6')}>
                      <Label className={cx('mail-section-input-label', 'font-Nunito')}>
                        Email *
                      </Label>
                      <div>
                        <FarmityInput
                          type='text'
                          className={cx('mail-section-input')}
                          name={''}
                        />
                      </div>
                    </div>

                    {/* Content  */}
                    <div className={cx('col-md-12 mb-5')}>
                      <Label className={cx('mail-section-input-label', 'font-Nunito')}>
                        Lời nhắn *
                      </Label>
                      <div>
                        <FarmityInput
                          type='textarea'
                          className={cx('mail-section-input')}
                          style={{
                            height: '12rem'
                          }}
                          name={''}
                        />
                      </div>
                    </div>

                    {/* Button send  */}
                    <div className={cx('col-12')}>
                      <FarmityButton
                        className={cx('w-100 py-3')}
                        title={'Gửi thông tin'}
                      >
                        Gửi thông tin
                      </FarmityButton>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mail End */}

      {/* Process Start */}
      <div className={cx('container-process-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          {/* Process title  */}
          <div className={cx('text-center pb-4')}>
            <div className={cx('d-flex justify-content-center')}>
              <h6
                className={cx(
                  'section-title',
                  'text-center text-uppercase px-3 font-Nunito'
                )}
              >
                Quy Trình
              </h6>
            </div>

            <h1 className={cx('section-sub-title', 'mb-5 font-Nunito')}>
              Dễ Dàng Trong 3 Bước
            </h1>
          </div>

          {/* Process content  */}
          <div className={cx('row gy-5 gx-4 justify-content-center mt-1')}>
            {/* Process item  */}
            <div className={cx('col-lg-4 col-sm-6 text-center pt-4')}>
              <div className={cx('process-item-wrapper', 'pt-5 pb-4 px-4')}>
                <div className={cx('process-item-icon-wrapper')}>
                  <MdLogin className={cx('process-item-icon')} />
                </div>
                <h5 className={cx('process-item-title', 'font-Nunito')}>Đăng Nhập</h5>
                <hr className={cx('process-item-hr-top', 'mb-1')} />
                <hr className={cx('process-item-hr-bottom', 'mt-0')} />
                <p className={cx('mb-0')}>
                  Sử dụng tài khoản được cấp để truy cập hệ thống quản lý trường học. Mọi
                  thông tin học sinh, giáo viên, thời khóa biểu và điểm danh sẽ được bảo
                  mật và quản lý chặt chẽ.
                </p>
              </div>
            </div>

            {/* Process item  */}
            <div className={cx('col-lg-4 col-sm-6 text-center pt-4')}>
              <div className={cx('process-item-wrapper', 'pt-5 pb-4 px-4')}>
                <div className={cx('process-item-icon-wrapper')}>
                  <SiManageiq className={cx('process-item-icon')} />
                </div>
                <h5 className={cx('process-item-title', 'font-Nunito')}>
                  Quản Lý Thông Tin
                </h5>
                <hr className={cx('process-item-hr-top', 'mb-1')} />
                <hr className={cx('process-item-hr-bottom', 'mt-0')} />
                <p className={cx('mb-0')}>
                  Dễ dàng cập nhật và quản lý thông tin học sinh, giáo viên, điểm danh và
                  thời khóa biểu. Hệ thống giúp nhà trường theo dõi và sắp xếp dữ liệu một
                  cách khoa học, chính xác.
                </p>
              </div>
            </div>

            {/* Process item  */}
            <div className={cx('col-lg-4 col-sm-6 text-center pt-4')}>
              <div className={cx('process-item-wrapper', 'pt-5 pb-4 px-4')}>
                <div className={cx('process-item-icon-wrapper')}>
                  <TbReportSearch className={cx('process-item-icon')} />
                </div>
                <h5 className={cx('process-item-title', 'font-Nunito')}>
                  Theo Dõi và Báo Cáo
                </h5>
                <hr className={cx('process-item-hr-top', 'mb-1')} />
                <hr className={cx('process-item-hr-bottom', 'mt-0')} />
                <p className={cx('mb-0')}>
                  Xem và xuất báo cáo chi tiết về tình hình học tập, chuyên cần và lịch
                  học của từng lớp, từng học sinh. Hỗ trợ nhà trường đưa ra quyết định
                  nhanh chóng và hiệu quả trong công tác quản lý.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Process End */}

      {/* Team Start */}
      {/* <div className={cx('container-team-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          <div className={cx('text-center')}>
            <div className={cx('d-flex justify-content-center')}>
              <h6
                className={cx(
                  'section-title',
                  'text-center text-uppercase px-3 font-Nunito'
                )}
              >
                Nhân Viên Hỗ Trợ
              </h6>
            </div>
            <h1 className={cx('section-sub-title', 'mb-5 font-Nunito')}>
              Thông Tin Nhân Viên Hỗ Trợ
            </h1>
          </div>

          <div className={cx('row g-4')}>
            <div className={cx('team-item-wrapper')}>
              <div className={cx('team-item', 'pb-2')}>
                <div
                  className={cx(
                    'team-item-img-wrapper',
                    'overflow-hidden d-flex justify-content-center'
                  )}
                >
                  <img
                    className={cx('img-fluid')}
                    src={AvatarImage}
                    alt='avatar-team-member'
                  />
                </div>
                <div className={cx('team-item-social-wrapper')}>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaTwitter />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaInstagram />
                  </Link>
                </div>
                <div className='text-center p-4'>
                  <h5
                    className='mb-1 font-Nunito'
                    style={{
                      color: '#2C3E50',
                      fontSize: '2.2rem',
                      fontWeight: '800'
                    }}
                  >
                    Nguyễn Thanh Phúc
                  </h5>
                  <p>Bộ phận Kĩ Thuật</p>
                </div>
              </div>
            </div>

            <div className={cx('team-item-wrapper')}>
              <div className={cx('team-item', 'pb-2')}>
                <div
                  className={cx(
                    'team-item-img-wrapper',
                    'overflow-hidden d-flex justify-content-center'
                  )}
                >
                  <img
                    className={cx('img-fluid')}
                    src={AvatarImage}
                    alt='avatar-team-member'
                  />
                </div>
                <div className={cx('team-item-social-wrapper')}>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaTwitter />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaInstagram />
                  </Link>
                </div>
                <div className='text-center p-4'>
                  <h5
                    className='mb-1 font-Nunito'
                    style={{
                      color: '#2C3E50',
                      fontSize: '2.2rem',
                      fontWeight: '800'
                    }}
                  >
                    Đào Thiên Hiểu Lợi
                  </h5>
                  <p>Bộ phận Kĩ Thuật</p>
                </div>
              </div>
            </div>

            <div className={cx('team-item-wrapper')}>
              <div className={cx('team-item', 'pb-2')}>
                <div
                  className={cx(
                    'team-item-img-wrapper',
                    'overflow-hidden d-flex justify-content-center'
                  )}
                >
                  <img
                    className={cx('img-fluid')}
                    src={AvatarImage}
                    alt='avatar-team-member'
                  />
                </div>
                <div className={cx('team-item-social-wrapper')}>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaTwitter />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaInstagram />
                  </Link>
                </div>
                <div className='text-center p-4'>
                  <h5
                    className='mb-1 font-Nunito'
                    style={{
                      color: '#2C3E50',
                      fontSize: '2.2rem',
                      fontWeight: '800'
                    }}
                  >
                    Nguyên Khánh
                  </h5>
                  <p>Bộ phận Kĩ Thuật</p>
                </div>
              </div>
            </div>

            <div className={cx('team-item-wrapper')}>
              <div className={cx('team-item', 'pb-2')}>
                <div
                  className={cx(
                    'team-item-img-wrapper',
                    'overflow-hidden d-flex justify-content-center'
                  )}
                >
                  <img
                    className={cx('img-fluid')}
                    src={AvatarImage}
                    alt='avatar-team-member'
                  />
                </div>
                <div className={cx('team-item-social-wrapper')}>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaTwitter />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaInstagram />
                  </Link>
                </div>
                <div className='text-center p-4'>
                  <h5
                    className='mb-1 font-Nunito'
                    style={{
                      color: '#2C3E50',
                      fontSize: '2.2rem',
                      fontWeight: '800'
                    }}
                  >
                    Thành Dương
                  </h5>
                  <p>Bộ phận Kĩ Thuật</p>
                </div>
              </div>
            </div>

            <div className={cx('team-item-wrapper')}>
              <div className={cx('team-item', 'pb-2')}>
                <div
                  className={cx(
                    'team-item-img-wrapper',
                    'overflow-hidden d-flex justify-content-center'
                  )}
                >
                  <img
                    className={cx('img-fluid')}
                    src={AvatarImage}
                    alt='avatar-team-member'
                  />
                </div>
                <div className={cx('team-item-social-wrapper')}>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaFacebookF />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaTwitter />
                  </Link>
                  <Link
                    className={cx('team-item-social-btn', 'mx-2')}
                    to={''}
                  >
                    <FaInstagram />
                  </Link>
                </div>
                <div className='text-center p-4'>
                  <h5
                    className='mb-1 font-Nunito'
                    style={{
                      color: '#2C3E50',
                      fontSize: '2.2rem',
                      fontWeight: '800'
                    }}
                  >
                    Tạ Minh Khang
                  </h5>
                  <p>Bộ phận Kĩ Thuật</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* Team End */}

      {/* Testimonial Start */}
      {/* <div className={cx('container-testimonial-wrapper', 'container-xxl')}>
        <div className={cx('container')}>
          <div className={cx('text-center')}>
            <div className={cx('d-flex justify-content-center')}>
              <h6
                className={cx(
                  'section-title',
                  'text-center text-uppercase px-3 font-Nunito'
                )}
              >
                Nhận Xét Và Đánh Giá
              </h6>
            </div>
            <h1 className={cx('section-sub-title', 'mb-5 font-Nunito')}>
              Nhận Xét Của Người Dùng!!!
            </h1>
          </div>

          <div className={cx('container-slider-wrapper', 'container-xxl')}>
            <div className={cx('container')}>
              <Slider
                {...settings}
                className={cx('testimonial-carousel', 'position-relative')}
              >
                {listComment.map((listCommentItem, index) => (
                  <div
                    key={index}
                    className={cx('testimonial-item', 'text-center border p-4 mb-4')}
                  >
                    <img
                      className={cx('comment-user-avatar', 'shadow p-1 mx-auto mb-4')}
                      src={listCommentItem.avatar}
                    />
                    <h5 className={cx('comment-user-name', 'mb-1 font-Nunito')}>
                      {listCommentItem.name}
                    </h5>
                    <p className={cx('comment-user-location', 'mb-4')}>
                      {listCommentItem.location}
                    </p>
                    <p className={cx('mt-2 mb-0')}>{listCommentItem.feedback}</p>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div> */}
      {/* Testimonial End */}

      {/* Back to Top */}
      {isScrollTop && (
        <FarmityButton
          className={cx('btn-back-to-top')}
          onClick={scrollToTop}
          title={''}
          leftIcon={<FaLongArrowAltUp className={cx('btn-back-to-top-icon')} />}
        />
      )}
    </>
  );
};

export default HomePage;
