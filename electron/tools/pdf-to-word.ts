// import { exec } from 'child_process';
import path from 'path';
// import fs from 'fs';
import { dialog } from 'electron';
// 打开文件选择框并返回文件路径
export const openFileDialog = async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile']
  });
  console.log(result);
  if (!result.canceled) {
    return result.filePaths[0];  // 返回选择的文件路径
  }
};
// export const convertPdfToWord = (pdfPath: string, outputDir: string) => {
//   // 确保输出目录存在
//   if (!fs.existsSync(outputDir)) {
//     fs.mkdirSync(outputDir, { recursive: true });
//   }

//   // 获取文件名和扩展名
//   const fileName = path.basename(pdfPath, '.pdf');
//   const outputFile = path.join(outputDir, `${fileName}.docx`);

//   // 执行 soffice 命令进行转换
//   exec(`soffice --headless --convert-to docx "${pdfPath}" --outdir "${outputDir}"`, (error, stdout, stderr) => {
//     if (error) {
//       console.error(`Error during conversion: ${error.message}`);
//       return;
//     }
//     if (stderr) {
//       console.error(`stderr: ${stderr}`);
//       return;
//     }
//     console.log(`Conversion successful! Word file saved at: ${outputFile}`);
//   });
// };

// 示例使用：转换文件
