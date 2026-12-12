import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";

/* ===================================
   COLORS
=================================== */

const COLORS = {
  primary: [37, 99, 235],
  success: [22, 163, 74],
  danger: [220, 38, 38],
  dark: [31, 41, 55],
  gray: [107, 114, 128],
  light: [243, 244, 246],
};

/* ===================================
   FORMATTERS
=================================== */

const formatPrice = (price = 0) =>
  `₹${Number(price).toLocaleString("en-IN")}`;

const safe = (value) =>
  value === undefined || value === null || value === ""
    ? "-"
    : value;

/* ===================================
   QR GENERATOR
=================================== */

const generateQRCode = async (text) => {
  try {
    return await QRCode.toDataURL(text);
  } catch (err) {
    console.error(err);
    return null;
  }
};

/* ===================================
   MAIN FUNCTION
=================================== */

export async function generateBookingPDF(
  booking
) {
  const doc = new jsPDF();

  /* HEADER */

  doc.setFillColor(...COLORS.primary);
  doc.rect(0, 0, 210, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("✈ TravelVerse", 14, 16);

  doc.setFontSize(10);
  doc.text(
    "Professional Travel Booking Ticket",
    14,
    23
  );

  /* TITLE */

  doc.setTextColor(...COLORS.dark);
  doc.setFontSize(18);
  doc.text(
    "BOOKING CONFIRMATION",
    14,
    42
  );

  doc.setFontSize(11);

  doc.text(
    `Booking ID : ${safe(
      booking.bookingId
    )}`,
    14,
    52
  );

  doc.text(
    `Status : ${
      booking.status || "CONFIRMED"
    }`,
    130,
    52
  );

  doc.text(
    `Booking Date : ${new Date().toLocaleDateString()}`,
    14,
    60
  );
    /* ===================================
     TRAVELLER DETAILS
  =================================== */

  autoTable(doc, {
    startY: 68,
    head: [["Traveller Details", ""]],
    body: [
      ["Name", safe(booking.userName)],
      ["Email", safe(booking.email)],
      ["Phone", safe(booking.phone)],
      [
        "Travellers",
        safe(
          booking.guests ||
            booking.travelers ||
            1
        ),
      ],
    ],
    headStyles: {
      fillColor: COLORS.primary,
      textColor: 255,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
  });

  /* ===================================
     BOOKING DETAILS
  =================================== */

  const bookingRows = [
    [
      "Booking Type",
      safe(
        booking.bookingType ||
          booking.type
      ),
    ],
    [
      "Title",
      safe(
        booking.itemName ||
          booking.title
      ),
    ],
    [
      "Destination",
      safe(
        booking.destination ||
          booking.location
      ),
    ],
    [
      "Hotel",
      safe(booking.hotel),
    ],
    [
      "Travel Date",
      safe(
        booking.date ||
          booking.startDate
      ),
    ],
    [
      "Check In",
      safe(booking.checkIn),
    ],
    [
      "Check Out",
      safe(booking.checkOut),
    ],
  ];

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Booking Details", ""]],
    body: bookingRows,
    headStyles: {
      fillColor: COLORS.success,
      textColor: 255,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
  });

  /* ===================================
     PAYMENT DETAILS
  =================================== */

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Payment Summary", "Amount"]],
    body: [
      [
        "Base Fare",
        formatPrice(
          booking.baseFare ||
            booking.price ||
            0
        ),
      ],
      [
        "Taxes",
        formatPrice(
          booking.taxes || 0
        ),
      ],
      [
        "Convenience Fee",
        formatPrice(
          booking.convenienceFee ||
            0
        ),
      ],
      [
        "Total Paid",
        formatPrice(
          booking.totalAmount ||
            booking.price ||
            0
        ),
      ],
    ],
    headStyles: {
      fillColor: COLORS.dark,
      textColor: 255,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
  });
    /* ===================================
     QR CODE
  =================================== */

  const qrText = `
TravelVerse Booking

Booking ID : ${safe(booking.bookingId)}

Traveller : ${safe(booking.userName)}

Booking Type : ${safe(
    booking.bookingType
  )}

Amount Paid : ${formatPrice(
    booking.totalAmount ||
      booking.price ||
      0
  )}

Status : CONFIRMED
`;

  const qrImage =
    await generateQRCode(qrText);

  if (qrImage) {
    doc.addImage(
      qrImage,
      "PNG",
      150,
      doc.lastAutoTable.finalY + 8,
      40,
      40
    );
  }

  /* ===================================
     PAID STAMP
  =================================== */

  doc.setTextColor(...COLORS.success);
  doc.setFontSize(18);
  doc.text(
    "✔ PAYMENT SUCCESSFUL",
    14,
    doc.lastAutoTable.finalY + 18
  );

  /* ===================================
     CUSTOMER SUPPORT
  =================================== */

  doc.setTextColor(...COLORS.dark);

  doc.setFontSize(12);

  doc.text(
    "Customer Support",
    14,
    doc.lastAutoTable.finalY + 38
  );

  doc.setFontSize(10);

  doc.text(
    "📧 support@travelverse.com",
    14,
    doc.lastAutoTable.finalY + 46
  );

  doc.text(
    "📞 +91 9876543210",
    14,
    doc.lastAutoTable.finalY + 53
  );

  doc.text(
    "🌐 www.travelverse.com",
    14,
    doc.lastAutoTable.finalY + 60
  );

  /* ===================================
     TERMS
  =================================== */

  doc.setFontSize(11);

  doc.setTextColor(...COLORS.primary);

  doc.text(
    "Terms & Conditions",
    14,
    doc.lastAutoTable.finalY + 78
  );

  doc.setFontSize(9);

  doc.setTextColor(...COLORS.gray);

  const terms = [
    "• Carry a valid government ID during travel.",
    "• Reach airport at least 2 hours before departure.",
    "• Hotel check-in/check-out depends on hotel policy.",
    "• Cancellation and refund policy applies.",
    "• Keep this ticket safe for verification.",
  ];

  let y =
    doc.lastAutoTable.finalY + 86;

  terms.forEach((line) => {
    doc.text(line, 14, y);
    y += 6;
  });

  /* ===================================
     FOOTER
  =================================== */

  doc.setDrawColor(...COLORS.primary);

  doc.line(
    14,
    275,
    196,
    275
  );

  doc.setFontSize(10);

  doc.setTextColor(...COLORS.dark);

  doc.text(
    "Thank you for choosing TravelVerse ❤️",
    14,
    282
  );

  doc.text(
    "Generated by TravelVerse Booking System",
    14,
    288
  );
    /* ===================================
     SAVE PDF
  =================================== */

  const bookingId =
    booking.bookingId ||
    `TV${Date.now()}`;

  const filename = `TravelVerse_Ticket_${bookingId}.pdf`;

  doc.save(filename);

  return filename;
}