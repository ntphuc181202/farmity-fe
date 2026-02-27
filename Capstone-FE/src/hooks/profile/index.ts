import {
    useGetStudentProfileQuery,
    useGetTeacherProfileQuery,
    useUpdateTeacherProfileMutation,
    useUpdateStudentProfileMutation,
    useUploadAvatarProfileMutation,
    useDeleteAvatarProfileMutation,
    useSaveAvatarTeacherMutation,
    useDeleteAvatarTeacherMutation,
    useSaveAvatarStudentMutation,
    useDeleteAvatarStudentMutation,
    useChangeStudentPasswordMutation,
    useChangeTeacherPasswordMutation,
    ISaveAvatar,
    IDeleteAvatar
} from '@/services/profile';
import { useToast } from '@/components/Toast';

const useUploadAvatar = () => {
  const { showSuccess, showError} = useToast();
  const [uploadAvatar] = useUploadAvatarProfileMutation();

  const update = async (uploadAvatarData: ISaveAvatar): Promise<boolean> => {
    try {
        const response = await uploadAvatar(uploadAvatarData).unwrap();
        
        if (response) {
          showSuccess('Cập nhật ảnh đại diện thành công!');
          return true;
        } else {
          showError('Không thể cập nhật ảnh đại diện!');
          return false;
        }
      } catch (error) {
        console.error('Lỗi khi tải lên avatar:', error);
        showError('Đã xảy ra lỗi khi tải lên avatar!');
        return false;
      }
    };
    return update;
};

const useDeleteAvatar = () => {
    const { showSuccess, showError} = useToast();
    const [deleteAvatar] = useDeleteAvatarProfileMutation();
  
    const remove = async (deleteAvatarData: IDeleteAvatar): Promise<boolean> => {
      try {
          const response  = await deleteAvatar(deleteAvatarData);
          if (!response?.error) {
            showSuccess('Xóa ảnh đại diện thành công!');
            return true;
          } else {
            const messageDes = (response.error as {data: {message: string}})?.data.message || "Lỗi không xác định!";
            showError('Không thể xóa ảnh đại diện!', messageDes);
            return false;
          }
        } catch (error) {
          console.error('Lỗi khi xóa avatar:', error);
          showError('Đã xảy ra lỗi khi xóa ảnh đại diện!');
          return false;
        }
      };
      return remove;
  };

export {
  useGetStudentProfileQuery,
  useGetTeacherProfileQuery,
  useUpdateTeacherProfileMutation,
  useUpdateStudentProfileMutation,
  useUploadAvatarProfileMutation,
  useSaveAvatarTeacherMutation,
  useDeleteAvatarTeacherMutation,
  useSaveAvatarStudentMutation,
  useDeleteAvatarStudentMutation,
  useChangeStudentPasswordMutation,
  useChangeTeacherPasswordMutation, useUploadAvatar, useDeleteAvatar
};
