import { Button, Table } from 'antd';
import { SubjectColumns } from './_components/columnTypes';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import CreateSubjectModal from './_components/add';
import { get } from 'http';
import UpdateSubjectModal from './_components/update';
import ConfirmDeleteModal from './_components/delete';
import { useGetSubjectsQuery } from '@/services/class';
import { useDeleteSubject, useGetSubjects } from '@/hooks/class';
import ConfirmModal from '@/components/ConfirmModal';

const SubjectList = () => {
  const { getSchoolInfo } = useGetInfo();

  const { subjects, refetch } = useGetSubjects({
    schoolId: getSchoolInfo()?.schoolId
  });

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');

  const [createSubjectModal, setCreateSubjectModal] = useState<boolean>(false);
  const [updateSubjectModal, setUpdateSubjectModal] = useState<boolean>(false);
  const [deleteSubjectModal, setDeleteSubjectModal] = useState<boolean>(false);

  const handleUpdate = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setUpdateSubjectModal(true);
  };

  const handleSetDelete = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setDeleteSubjectModal(true);
  };

  const deleteSub = useDeleteSubject();

  const handleDelete = async () => {
    const isSuccess = await deleteSub(selectedSubjectId);
    if (isSuccess) {
      handleEvent();
      setDeleteSubjectModal(false);
    }
  };

  const handleEvent = () => {
    refetch();
  };

  return (
    <>
      <div className='d-flex justify-content-end p-3'>
        <Button
          type='primary'
          icon={<PlusOutlined />}
          onClick={() => setCreateSubjectModal(true)}
        >
          Tạo môn học
        </Button>
      </div>
      <Table
        columns={SubjectColumns}
        dataSource={
          subjects && subjects.length > 0
            ? subjects.map(subject => ({
                ...subject,
                onUpdate: () => handleUpdate(subject.subjectId),
                onDelete: () => handleSetDelete(subject.subjectId)
              }))
            : []
        }
        rowKey={(record: any) => record.key || JSON.stringify(record)}
      />
      <CreateSubjectModal
        open={createSubjectModal}
        onClose={() => setCreateSubjectModal(false)}
        onReload={handleEvent}
      />
      <UpdateSubjectModal
        open={updateSubjectModal}
        onClose={() => setUpdateSubjectModal(false)}
        subjectId={selectedSubjectId}
        onReload={handleEvent}
      />
      {/* <ConfirmDeleteModal
        open={deleteSubjectModal}
        onClose={() => setDeleteSubjectModal(false)}
        onReload={handleEvent}
        subjectId={selectedSubjectId}
      /> */}
      <ConfirmModal
        isOpen={deleteSubjectModal}
        onClose={() => setDeleteSubjectModal(false)}
        onConfirm={handleDelete}
        title='Xác nhận xoá'
        message='Bạn có chắc chắn muốn xoá môn học này không?'
        type='error'
      />
    </>
  );
};

export default SubjectList;
