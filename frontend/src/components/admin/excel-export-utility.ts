import { AdminGuest } from "./AdminStateContext";

export function exportGuestEntriesToCsv(guests: AdminGuest[]) {
  const dateStr = new Date().toISOString().split("T")[0].replace(/-/g, "_");
  const fileName = `Guest_Contribution_Report_${dateStr}.csv`;

  const headers = ["Guest Name", "Place", "Amount", "Payment Type", "Phone Number", "Transaction ID", "Date", "Time", "Wedding Name"];
  
  const csvRows = [
    headers.join(","),
    ...guests.map(g => [
      escapeCsvField(g.guestName),
      escapeCsvField(g.village),
      g.amount,
      escapeCsvField(g.paymentMethod),
      escapeCsvField(g.phone),
      escapeCsvField(g.transactionId),
      escapeCsvField(g.date),
      escapeCsvField(g.time),
      escapeCsvField("Priya & Chandru's Wedding")
    ].join(","))
  ];

  // Include UTF-8 BOM (\uFEFF) for universal mobile & desktop Excel rendering
  const csvBlob = new Blob(["\uFEFF" + csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
  triggerDownload(csvBlob, fileName);
}

export function exportGuestEntriesToExcel(guests: AdminGuest[]) {
  const dateStr = new Date().toISOString().split("T")[0].replace(/-/g, "_");
  const fileName = `Guest_Contribution_Report_${dateStr}.xlsx`;

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="11" ss:Color="#000000"/>
  </Style>
  <Style ss:ID="HeaderStyle">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="12" ss:Color="#FFFFFF" ss:Bold="1"/>
   <Interior ss:Color="#6F3DFF" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="TitleStyle">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="16" ss:Color="#6F3DFF" ss:Bold="1"/>
  </Style>
  <Style ss:ID="EvenRow">
   <Alignment ss:Vertical="Center"/>
   <Interior ss:Color="#F4EFFE" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="CurrencyStyle">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="&#34;₹&#34;#,##0"/>
  </Style>
  <Style ss:ID="CurrencyStyleEven">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <Interior ss:Color="#F4EFFE" ss:Pattern="Solid"/>
   <NumberFormat ss:Format="&#34;₹&#34;#,##0"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="Guest Contributions">
  <Table ss:ExpandedColumnCount="9" x:FullColumns="1" x:FullRows="1" ss:DefaultColumnWidth="120">
   <Column ss:Width="160"/>
   <Column ss:Width="130"/>
   <Column ss:Width="130"/>
   <Column ss:Width="120"/>
   <Column ss:Width="130"/>
   <Column ss:Width="140"/>
   <Column ss:Width="120"/>
   <Column ss:Width="100"/>
   <Column ss:Width="180"/>
   
   <Row ss:Height="30">
    <Cell ss:MergeAcross="8" ss:StyleID="TitleStyle"><Data ss:Type="String">PRIYA &amp; CHANDRU WEDDING - GUEST CONTRIBUTION REPORT</Data></Cell>
   </Row>

   <Row ss:Height="25">
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Guest Name</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Place / Village</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Amount</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Payment Type</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Phone Number</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Transaction ID</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Date</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Time</Data></Cell>
    <Cell ss:StyleID="HeaderStyle"><Data ss:Type="String">Wedding Name</Data></Cell>
   </Row>
   ${guests.map((g, idx) => {
     const isEven = idx % 2 === 1;
     const rowStyle = isEven ? ' ss:StyleID="EvenRow"' : '';
     const currStyle = isEven ? ' ss:StyleID="CurrencyStyleEven"' : ' ss:StyleID="CurrencyStyle"';
     return `
   <Row ss:Height="22">
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.guestName)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.village)}</Data></Cell>
    <Cell${currStyle}><Data ss:Type="Number">${g.amount}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.paymentMethod)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.phone)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.transactionId)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.date)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">${escapeXml(g.time)}</Data></Cell>
    <Cell${rowStyle}><Data ss:Type="String">Priya &amp; Chandru's Wedding</Data></Cell>
   </Row>`;
   }).join("")}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob([xmlContent], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  triggerDownload(blob, fileName);
}

function escapeCsvField(field: string): string {
  if (field.includes(",") || field.includes('"') || field.includes("\n")) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
