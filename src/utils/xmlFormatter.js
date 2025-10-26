import xmlFormat from 'xml-formatter';

export const xmlBeautify = (xmlString) => {
    return xmlFormat(xmlString);
};