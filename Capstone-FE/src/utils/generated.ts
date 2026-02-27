import ExcelJS from 'exceljs';

export const generateUsername = (
  name: string,
  school: string,
  existingUsernames: Set<string>,
  dob?: string
) => {
  const getSchoolAbbr = (school: string) => {
    if (!school) return '';

    const normalized = school
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');

    const matchTHPT = normalized.match(/\bTHPT\b/i);
    const thptPart = matchTHPT ? 'THPT ' : '';

    const abbr =
      normalized
        .replace(/\bTHPT\b/i, '')
        .match(/\b\w/g)
        ?.join('')
        .toUpperCase() || '';

    return thptPart.trim() + '_' + abbr;
  };

  const getNameAbbr = (name: string) => {
    const parts = name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .split(' ')
      .filter(Boolean);

    if (parts.length < 2) return name;

    const lastName = parts.pop();
    const initials = parts.map(word => word[0]).join('');

    return `${lastName}${initials}`.toUpperCase();
  };

  const getDobAbbr = (dob: string) => {
    if (!dob) return '';

    const date = new Date(dob);
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return `${day}${month}`;
  };

  const schoolAbbr = getSchoolAbbr(school);
  const nameAbbr = getNameAbbr(name);
  const baseUsername = `${schoolAbbr}_${nameAbbr}${dob && getDobAbbr(dob) != '' ? `_${getDobAbbr(dob)}` : ''}`;
  let username = baseUsername;
  let counter = 1;

  while (existingUsernames.has(username)) {
    username = `${baseUsername}_${counter}`;
    counter++;
  }

  existingUsernames.add(username);

  return username;
};

export const generateScheduleForClass = async ({
  classIds,
  date
}: {
  classIds: string[];
  date: string;
}) => {
  const headers = ['Buổi', 'Tiết', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  const sampleMorning = [
    [
      'S',
      1,
      'MATH - NguyenB01',
      'MATH - TranC01',
      'CHEM - LeD01',
      'CHEM - NguyenB01',
      'GEOG - TranC01',
      ''
    ],
    [
      'S',
      2,
      'LIT - LeD01',
      'LIT - NguyenB01',
      'HIST - TranC01',
      'BIOL - LeD01',
      'MATH - NguyenB01',
      ''
    ],
    [
      'S',
      3,
      'IT - TranC01',
      'LIT - LeD01',
      'LIT - NguyenB01',
      'GEOG - TranC01',
      'CHEM - LeD01',
      ''
    ],
    [
      'S',
      4,
      'HIST - NguyenB01',
      'BIOL - TranC01',
      'MATH - LeD01',
      'MATH - NguyenB01',
      'ENG - TranC01',
      ''
    ],
    ['S', 5, 'PHYS - LeD01', 'BIOL - NguyenB01', 'BIOL - TranC01', '', '', '']
  ];

  const sampleAfternoon = [
    ['C', 1, '', '', 'ENG - LeD01', 'CHEM - NguyenB01', 'ENG - TranC01', ''],
    ['C', 2, '', '', '', '', '', ''],
    ['C', 3, '', '', 'BIOL - LeD01', 'GEOG - TranC01', 'CHEM - NguyenB01', ''],
    ['C', 4, '', '', '', '', '', ''],
    ['C', 5, '', '', '', '', '', '']
  ];

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('timetable-sample');
  worksheet.views = [{ showGridLines: false }];

  const quantity = classIds.length;

  for (let i = 1; i <= quantity; i++) {
    const start = 14 * (i - 1) + 1 + (i - 1);
    worksheet.mergeCells(`A${start}:H${start}`);
    worksheet.getCell(`A${start}`).value = `TKB TỪ ${date}`;
    worksheet.getCell(`A${start}`).font = { bold: true, size: 14 };
    worksheet.getCell(`A${start}`).alignment = { horizontal: 'center' };

    worksheet.mergeCells(`A${start + 1}:H${start + 1}`);
    worksheet.getCell(`A${start + 1}`).value = classIds[i - 1];
    worksheet.getCell(`A${start + 1}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'CCFFCC' }
    };
    worksheet.getCell(`A${start + 1}`).alignment = { horizontal: 'center' };

    worksheet.addRow(headers).font = { bold: true };
    sampleMorning.forEach(row => worksheet.addRow(row));

    worksheet.addRow(headers).font = { bold: true };
    sampleAfternoon.forEach(row => worksheet.addRow(row));

    worksheet.eachRow((row, rowIndex) => {
      if (rowIndex > start) {
        row.eachCell((cell, colIndex) => {
          cell.alignment = { vertical: 'middle', horizontal: 'center' };

          cell.border = {
            top: { style: 'thin' },
            bottom: { style: 'thin' },
            left: { style: 'thin' },
            right: { style: 'thin' }
          };

          if (rowIndex === start + 2 || rowIndex === start + 8) {
            cell.font = { bold: true };
            cell.border.top = { style: 'medium' };
            cell.border.bottom = { style: 'medium' };
          }

          if (
            rowIndex > 3 + (start - 1) &&
            colIndex > 2 &&
            rowIndex !== 9 + (start - 1)
          ) {
            // console.log(rowIndex, colIndex);
            cell.protection = { locked: false };
          }
        });
      }
    });
  }

  await worksheet.protect('password', {
    selectLockedCells: true,
    selectUnlockedCells: true,
    formatCells: false,
    formatColumns: false,
    formatRows: false,
    insertColumns: false,
    insertRows: false,
    insertHyperlinks: false,
    deleteColumns: false,
    deleteRows: false,
    sort: false,
    autoFilter: false,
    pivotTables: false
  });

  worksheet.columns.forEach((column, colIndex) => {
    if (column && colIndex > 1) {
      let maxLength = 0;
      column.eachCell?.({ includeEmpty: true }, cell => {
        if (cell.value && cell.value.toString().length > 2) {
          const cellText = cell.value.toString();
          maxLength = Math.max(maxLength, cellText.length);
        }
      });
      column.width = maxLength + 4;
    }
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'timetable.xlsx';
  link.click();

  console.log('File Excel đã được tạo và tải xuống!');
};
