import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

export interface TaskForExport {
  id: string
  title: string
  description: string
  location: string
  date: string
  time: string
  priority: string
  status: string
  assignedBy: string
  notes: string
  photos: string[] // data URLs
  dimension?: string
}

/** Download tasks as a PDF with embedded annotated photos */
export async function exportToPDF(vesselName: string, tasks: TaskForExport[]) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 14

  // --- Header ---
  doc.setFillColor(17, 24, 39) // navy-900
  doc.rect(0, 0, pageW, 28, 'F')
  doc.setFontSize(16)
  doc.setTextColor(52, 211, 153) // sea-400
  doc.setFont('helvetica', 'bold')
  doc.text('BhipDo Shipyard', margin, 11)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(148, 163, 184) // slate-400
  doc.text('Task Completion Report', margin, 17)
  doc.setFontSize(8)
  doc.text(`Vessel: ${vesselName}`, margin, 22)
  doc.text(`Generated: ${new Date().toLocaleString('id-ID')}`, pageW - margin, 22, { align: 'right' })

  // --- Summary table ---
  const completedTasks = tasks.filter((t) => t.status === 'completed')

  autoTable(doc, {
    startY: 33,
    head: [['ID', 'Judul Tugas', 'Lokasi', 'Dimensi', 'Waktu', 'Prioritas', 'Status']],
    body: completedTasks.map((t) => [
      t.id,
      t.title,
      t.location,
      t.dimension || '–',
      t.time,
      t.priority.toUpperCase(),
      'COMPLETED',
    ]),
    headStyles: { fillColor: [26, 35, 50], textColor: [52, 211, 153], fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { fontSize: 7.5, textColor: [203, 213, 225] },
    alternateRowStyles: { fillColor: [17, 24, 39] },
    styles: { overflow: 'linebreak', cellPadding: 2.5 },
    margin: { left: margin, right: margin },
    theme: 'grid',
  })

  // --- Photo evidence pages ---
  for (const task of completedTasks) {
    if (task.photos.length === 0) continue

    doc.addPage()

    // Task info header
    doc.setFillColor(26, 35, 50)
    doc.rect(0, 0, pageW, 20, 'F')
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(52, 211, 153)
    doc.text(task.title, margin, 8)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.5)
    doc.setTextColor(148, 163, 184)
    doc.text(`ID: ${task.id} | ${task.location} | ${task.time} | Kapal: ${vesselName}`, margin, 14)

    let yPos = 26
    const maxImgW = pageW - margin * 2
    const maxImgH = 80

    for (let i = 0; i < task.photos.length; i++) {
      const dataUrl = task.photos[i]

      // Get image dimensions
      const imgProps = await getImageDimensions(dataUrl)
      const ratio = Math.min(maxImgW / imgProps.width, maxImgH / imgProps.height)
      const w = imgProps.width * ratio
      const h = imgProps.height * ratio

      if (yPos + h + 12 > pageH - 10) {
        doc.addPage()
        yPos = 10
      }

      doc.setFontSize(7)
      doc.setTextColor(100, 116, 139)
      doc.text(`Foto Bukti #${i + 1}`, margin, yPos)
      yPos += 3

      try {
        const fmt = dataUrl.includes('image/png') ? 'PNG' : 'JPEG'
        doc.addImage(dataUrl, fmt, margin, yPos, w, h)
      } catch {
        doc.setTextColor(239, 68, 68)
        doc.text('[Gambar tidak dapat dimuat]', margin, yPos + 10)
      }

      yPos += h + 10
    }
  }

  // --- Footer on each page ---
  const totalPages = doc.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    doc.setFontSize(7)
    doc.setTextColor(71, 85, 105)
    doc.text(`Halaman ${i} / ${totalPages}`, pageW / 2, pageH - 6, { align: 'center' })
    doc.text('© BhipDo Shipyard Management System', margin, pageH - 6)
  }

  doc.save(`Laporan-${vesselName.replace(/\s+/g, '_')}-${formatDate()}.pdf`)
}

/** Download tasks as an Excel workbook */
export function exportToExcel(vesselName: string, tasks: TaskForExport[]) {
  const wb = XLSX.utils.book_new()

  // Sheet 1: Summary
  const summaryData = [
    ['BhipDo Shipyard – Task Completion Report'],
    [`Vessel: ${vesselName}`],
    [`Generated: ${new Date().toLocaleString('id-ID')}`],
    [],
    ['ID', 'Judul Tugas', 'Deskripsi', 'Lokasi', 'Tanggal', 'Waktu', 'Prioritas', 'Status', 'Ditugaskan Oleh', 'Catatan', 'Jumlah Foto'],
    ...tasks.map((t) => [
      t.id,
      t.title,
      t.description,
      t.location,
      t.date,
      t.time,
      t.priority.toUpperCase(),
      t.status === 'completed' ? 'SELESAI' : t.status === 'in-progress' ? 'DALAM PROSES' : 'MENUNGGU',
      t.assignedBy,
      t.notes,
      t.photos.length,
    ]),
  ]

  const ws = XLSX.utils.aoa_to_sheet(summaryData)

  // Column widths
  ws['!cols'] = [
    { wch: 12 }, { wch: 40 }, { wch: 45 }, { wch: 20 },
    { wch: 14 }, { wch: 16 }, { wch: 12 }, { wch: 14 },
    { wch: 20 }, { wch: 30 }, { wch: 12 },
  ]

  XLSX.utils.book_append_sheet(wb, ws, 'Rekap Tugas')

  // Sheet 2: Completed tasks only
  const completedData = [
    ['ID', 'Judul Tugas', 'Lokasi', 'Tanggal', 'Waktu', 'Prioritas', 'Ditugaskan Oleh', 'Jumlah Foto Bukti'],
    ...tasks
      .filter((t) => t.status === 'completed')
      .map((t) => [t.id, t.title, t.location, t.date, t.time, t.priority.toUpperCase(), t.assignedBy, t.photos.length]),
  ]
  const ws2 = XLSX.utils.aoa_to_sheet(completedData)
  ws2['!cols'] = [
    { wch: 12 }, { wch: 40 }, { wch: 20 }, { wch: 14 },
    { wch: 16 }, { wch: 12 }, { wch: 20 }, { wch: 20 },
  ]
  XLSX.utils.book_append_sheet(wb, ws2, 'Tugas Selesai')

  XLSX.writeFile(wb, `Laporan-${vesselName.replace(/\s+/g, '_')}-${formatDate()}.xlsx`)
}

function formatDate() {
  return new Date().toISOString().slice(0, 10)
}

function getImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve({ width: img.width, height: img.height })
    img.onerror = () => resolve({ width: 800, height: 600 })
    img.src = dataUrl
  })
}
