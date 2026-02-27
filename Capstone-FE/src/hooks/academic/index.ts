import { useToast } from '@/components/Toast';
import { useGetAllAcademicYearQuery, useGetAllGradeQuery } from '@/services/academic';

export const AcademicHooks = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();

  const { data: academics } = useGetAllAcademicYearQuery(null, {
    refetchOnMountOrArgChange: true
  });

  const { data: grades } = useGetAllGradeQuery(null, {
    refetchOnMountOrArgChange: true
  });

  const getAcademics = () => {
    try {
      return academics;
    } catch (e) {
      console.error('Error fetching academics:', e);
      return [];
    }
  };

  const getGrades = () => {
    try {
      return grades;
    } catch (e) {
      console.error('Error fetching grades:', e);
      return [];
    }
  };

  return {
    academics: getAcademics() || [],
    grades: getGrades() || []
  };
};
