import * as XLSX from 'xlsx';

export const DownloadAsExcel = (data, fileName, passedHeaders, index = null) => {
    //Process the raw data - Change default headers to custom headers
    let processedData = [...data],
        processedHeader = {};

    Object.keys(data[index ? index : 0]).forEach((header, i) => {
        processedHeader[header] = passedHeaders[i];
    });

    processedData.splice(0, 0, processedHeader);

    // Create blank workbook
    const workBook = XLSX.utils.book_new();

    // Convert json to worksheet
    const workSheet = XLSX.utils.json_to_sheet(processedData, {
        skipHeader: true,
    });

    // Insert the worksheet into workbook
    XLSX.utils.book_append_sheet(workBook, workSheet, ['sheet1']);

    // Download the sheet
    XLSX.writeFile(workBook, `${fileName}.xlsx`);
};

export const downloadXML = (xmlString, fileName = 'data.xml') => {
    // Create a Blob with the XML content and correct MIME type
    const blob = new Blob([xmlString], { type: 'application/xml' });

    // Create a temporary anchor element
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;

    // Append anchor to the DOM, trigger the download, then clean up
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href); // Free memory
}

export const DownloadFileFromBuffer = async (buffer, fileName, fileType) => {
    const blob = new Blob([buffer], {
        type: fileType,
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
};
