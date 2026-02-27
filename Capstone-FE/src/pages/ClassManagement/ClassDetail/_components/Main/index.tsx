import { Button, Card, Col, Result, Row } from 'antd';
import React from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import { useNavigate, useParams } from 'react-router-dom';
import InClassList from '../InClassList';
import ClassInfo from '../ClassInfo';
import { hasRole } from '@/permission/Permissions';
import { not_assign } from '@/pages/ClassManagement/Main';

const ClassDetailMainPage = () => {
  const navigate = useNavigate();
  const isSchoolAdmin = hasRole('SCHOOL_ADMIN');
  const { classId } = useParams();

  return (
    <>
      <Row gutter={[{ xs: 8, sm: 12, md: 16, lg: 16 }, 16]}>
        {isSchoolAdmin && (
          <Col span={24}>
            <Card>
              <Button
                type='primary'
                icon={<IoIosArrowBack />}
                onClick={() => navigate(-1)}
              >
                Trở lại
              </Button>
            </Card>
          </Col>
        )}
        {classId && classId !== not_assign ? (
          <>
            <Col
              md={12}
              lg={16}
            >
              <Card>
                <InClassList />
              </Card>
            </Col>
            <Col
              md={12}
              lg={8}
              style={{ width: '100%' }}
            >
              <Card>
                <ClassInfo />
              </Card>
            </Col>
          </>
        ) : (
          <>
            <Col
              span={24}
              style={{ width: '100%', height: '100%' }}
            >
              <Result
                title='Người dùng chưa được phân công lớp học'
                extra={
                  <Button
                    type='primary'
                    key='console'
                    onClick={() => navigate(-2)}
                  >
                    Trở lại
                  </Button>
                }
              />
            </Col>
          </>
        )}
      </Row>
    </>
  );
};

export default ClassDetailMainPage;
