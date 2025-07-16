import { Table as MuiTable } from '@mui/material';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

function createData(
  type: string,
  name: string,
  registrationDateAndTime: string,
  lastUpdatedDateAndTime: string,
  updater: string
) {
  return {
    type,
    name,
    registrationDateAndTime,
    lastUpdatedDateAndTime,
    updater,
  };
}

const dummyDatasRaw = [
  createData('folder', '01_CA', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
  createData('folder', '02_LOI', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
  createData('file', 'hogehogehoge.pdf', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
];

/**
 * モックデータを使用してテーブルを表示するコンポーネント
 * 実装完了後に削除する
 */
// TODO: 実装完了後に削除する
export const MockTable = () => {
  const randomCounts = Math.floor(Math.random() * 10) + 1;
  const dummyDatas = Array.from({ length: randomCounts }, (_, index) => 
    dummyDatasRaw[index % dummyDatasRaw.length]
  );

  return (
    <TableContainer>
      <MuiTable>
        <TableHead>
          <TableRow>
            <TableCell>種類</TableCell>
            <TableCell>名前</TableCell>
            <TableCell>登録日時</TableCell>
            <TableCell>最終更新日時</TableCell>
            <TableCell>更新者</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {dummyDatas.map((data, index) => (
            <TableRow key={`${data.name}-${index}`}>
              <TableCell variant='head'>{data.type === 'folder' ? 'fo' : 'fi'}</TableCell>
              <TableCell>{data.name}</TableCell>
              <TableCell>{data.registrationDateAndTime}</TableCell>
              <TableCell>{data.lastUpdatedDateAndTime}</TableCell>
              <TableCell>{data.updater}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};
