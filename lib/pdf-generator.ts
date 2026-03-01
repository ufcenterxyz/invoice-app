import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getCurrencySymbol } from './currencies';
import { formatDateUtcYmd } from './date-utils';

interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  total: number;
  currency: string;
  includeStamp: boolean;
  signatureDate: string | null;
  company: {
    name: string;
    address: string;
    bankAccountNumber: string | null;
    bankName: string | null;
    swiftCode: string | null;
    bankAddress: string | null;
    stamp: string | null;
  };
  customer: {
    name: string;
    address: string;
    email: string | null;
  };
  items: Array<{
    description: string;
    quantity: number;
    amount: number;
  }>;
}

const loadImage = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
};

export async function generateInvoicePDF(invoice: Invoice): Promise<jsPDF | null> {
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    let yPosition = 20;

    pdf.setFontSize(24);
    pdf.text('Invoice', 20, yPosition);
    yPosition += 15;

    pdf.setFontSize(10);
    pdf.text(`INVOICE DATE: ${formatDateUtcYmd(invoice.invoiceDate)}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`Name: ${invoice.company.name}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`INVOICE DUE TO DATE: ${formatDateUtcYmd(invoice.dueDate)}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`Address: ${invoice.company.address}`, 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`BILL TO: ${invoice.customer.name}`, 20, yPosition);
    yPosition += 7;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    if (invoice.customer.address) {
      const customerAddressLines = pdf.splitTextToSize(`Customer Address: ${invoice.customer.address}`, 170);
      customerAddressLines.forEach((line: string) => {
        pdf.text(line, 20, yPosition);
        yPosition += 5;
      });
    }
    if (invoice.customer.email) {
      pdf.text(`Email: ${invoice.customer.email}`, 20, yPosition);
      yPosition += 5;
    }
    yPosition += 5;

    const tableData = invoice.items.map(item => [
      item.description,
      item.quantity.toString(),
      `${getCurrencySymbol(invoice.currency)}${Number(item.amount).toLocaleString()}`
    ]);

    autoTable(pdf, {
      startY: yPosition,
      head: [['Description', 'Qty', 'Amount']],
      body: tableData,
      theme: 'plain',
      margin: { left: 20, right: 20 },
      styles: {
        fontSize: 10,
        cellPadding: { top: 3, bottom: 3, left: 3, right: 3 },
      },
      headStyles: {
        fontStyle: 'bold',
        fillColor: false,
        textColor: 0,
        lineWidth: 0.5,
        lineColor: 0,
      },
      bodyStyles: {
        lineWidth: 0.5,
        lineColor: 0,
      },
      columnStyles: {
        0: { cellWidth: 'auto', halign: 'left', cellPadding: { top: 3, bottom: 3, left: 2, right: 3 } },
        1: { cellWidth: 30, halign: 'left' },
        2: { cellWidth: 40, halign: 'right', cellPadding: { top: 3, bottom: 3, left: 3, right: 2 } },
      },
    });

    yPosition = (pdf as any).lastAutoTable.finalY + 10;

    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Total: ${getCurrencySymbol(invoice.currency)}${Number(invoice.total).toLocaleString()}`, 190, yPosition, { align: 'right' });
    yPosition += 15;

    pdf.setFontSize(12);
    pdf.text('Receipt Information', 20, yPosition);
    yPosition += 7;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Company & Paypal name: ${invoice.company.name}`, 20, yPosition);
    yPosition += 5;

    if (invoice.company.bankAccountNumber) {
      yPosition += 2;
      pdf.setFont('helvetica', 'bold');
      pdf.text('Beneficiary Account Information:', 20, yPosition);
      yPosition += 5;
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Beneficiary Name: ${invoice.company.name}`, 20, yPosition);
      yPosition += 5;
      pdf.text(`Beneficiary Account Number: ${invoice.company.bankAccountNumber}`, 20, yPosition);
      yPosition += 5;

      const addressLines = pdf.splitTextToSize(`Beneficiary Address: ${invoice.company.address}`, 170);
      addressLines.forEach((line: string) => {
        pdf.text(line, 20, yPosition);
        yPosition += 5;
      });

      if (invoice.company.swiftCode) {
        pdf.text(`Swift Code: ${invoice.company.swiftCode}`, 20, yPosition);
        yPosition += 5;
      }
      if (invoice.company.bankName) {
        pdf.text(`Beneficiary Bank Name: ${invoice.company.bankName}`, 20, yPosition);
        yPosition += 5;
      }
      if (invoice.company.bankAddress) {
        const bankAddressLines = pdf.splitTextToSize(`Beneficiary Bank Address: ${invoice.company.bankAddress}`, 170);
        bankAddressLines.forEach((line: string) => {
          pdf.text(line, 20, yPosition);
          yPosition += 5;
        });
      }
    }

    if (invoice.includeStamp && invoice.company.stamp) {
      yPosition += 20;

      const stampX = 105;
      const stampY = yPosition;
      const stampSize = 40;

      try {
        const img = await loadImage(invoice.company.stamp);
        pdf.addImage(img, 'PNG', stampX - stampSize/2, stampY, stampSize, stampSize);
      } catch (error) {
        console.error('Error loading stamp image:', error);
      }

      pdf.setFontSize(8);
      pdf.text('[Company Seal]', stampX, stampY + 15, { align: 'center' });
      pdf.setFont('helvetica', 'bold');
      pdf.text('Signature/Stamp', stampX, stampY + 20, { align: 'center' });

      // Always use invoice date for stamp
      pdf.setFont('helvetica', 'normal');
      pdf.text(formatDateUtcYmd(invoice.invoiceDate), stampX, stampY + 26, { align: 'center' });
    }

    return pdf;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return null;
  }
}
