import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ReceiptPDFProps {
  schoolName: string;
  schoolLocation: string;
  period: string;
  amount: number;
  paidAt: string;
  receiptNumber: string;
  invoiceRef?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatAmount = (amount: number) =>
  `NGN ${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(amount)}`;

const numberToWords = (n: number): string => {
  const ones = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine",
    "Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  if (n === 0) return "Zero";
  if (n < 20) return ones[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
  if (n < 1000) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + numberToWords(n % 100) : "");
  if (n < 1_000_000) return numberToWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + numberToWords(n % 1000) : "");
  if (n < 1_000_000_000) return numberToWords(Math.floor(n / 1_000_000)) + " Million" + (n % 1_000_000 ? " " + numberToWords(n % 1_000_000) : "");
  return numberToWords(Math.floor(n / 1_000_000_000)) + " Billion" + (n % 1_000_000_000 ? " " + numberToWords(n % 1_000_000_000) : "");
};

const amountInWords = (n: number) => `${numberToWords(n)} Naira Only.`;

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// ─── Colors ───────────────────────────────────────────────────────────────────

const BLUE        = "#1565C0";
const GREEN       = "#2e7d32";
const GREEN_BG    = "#f1faf1";
const GREEN_BADGE = "#e8f5e9";
const DARK_TEXT   = "#1a1a1a";
const GRAY_TEXT   = "#555555";
const LIGHT_GRAY  = "#f7f8fa";
const BORDER_CLR  = "#d0d0d0";
const WHITE       = "#ffffff";

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  page: {
    backgroundColor: WHITE,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: DARK_TEXT,
    paddingTop: 48,
    paddingBottom: 64,
    paddingHorizontal: 52,
  },

  // ── Header ──
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 },
  brandName: { fontSize: 30, fontFamily: "Helvetica-Bold", color: BLUE },
  brandSub: { fontSize: 10, fontFamily: "Helvetica-Bold", color: DARK_TEXT, marginTop: 2 },
  brandMeta: { fontSize: 8.5, color: GRAY_TEXT, lineHeight: 1.6 },

  // Receipt badge (green pill)
  receiptBadge: {
    backgroundColor: GREEN,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: "flex-start",
    marginBottom: 6,
  },
  receiptBadgeText: { fontSize: 13, fontFamily: "Helvetica-Bold", color: WHITE, letterSpacing: 0.5 },
  receiptNum: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, textAlign: "right" },
  receiptDate: { fontSize: 9, color: GRAY_TEXT, textAlign: "right", marginTop: 2 },
  receiptInvRef: { fontSize: 9, color: GRAY_TEXT, textAlign: "right" },

  // ── Divider ──
  divider: { borderBottomWidth: 1.5, borderBottomColor: BLUE, marginBottom: 18, marginTop: 4 },

  // ── Two column info boxes ──
  twoCol: { flexDirection: "row", gap: 14, marginBottom: 18 },
  infoBox: {
    flex: 1,
    backgroundColor: LIGHT_GRAY,
    borderRadius: 6,
    padding: 14,
  },
  infoLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: BLUE,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 7,
  },
  infoName: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, marginBottom: 3 },
  infoSub: { fontSize: 9.5, color: GRAY_TEXT, lineHeight: 1.5 },

  // ── Line items table ──
  tableHeader: {
    flexDirection: "row",
    backgroundColor: BLUE,
    borderRadius: 4,
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginBottom: 0,
  },
  thDesc: { flex: 2.2, fontSize: 8.5, fontFamily: "Helvetica-Bold", color: WHITE, textTransform: "uppercase", letterSpacing: 0.4 },
  thTerm: { flex: 1.2, fontSize: 8.5, fontFamily: "Helvetica-Bold", color: WHITE, textTransform: "uppercase", letterSpacing: 0.4, textAlign: "center" },
  thAmt:  { flex: 0.9, fontSize: 8.5, fontFamily: "Helvetica-Bold", color: WHITE, textTransform: "uppercase", letterSpacing: 0.4, textAlign: "right" },

  tableRow: {
    flexDirection: "row",
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eeeeee",
    alignItems: "center",
  },
  tdDescWrap: { flex: 2.2 },
  tdDescMain: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, marginBottom: 2 },
  tdDescSub:  { fontSize: 8.5, color: BLUE },
  tdTerm: { flex: 1.2, fontSize: 9.5, color: GRAY_TEXT, textAlign: "center" },
  tdAmt:  { flex: 0.9, fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, textAlign: "right" },

  // ── Total block (green) ──
  totalBlock: {
    borderWidth: 1,
    borderColor: GREEN,
    borderRadius: 6,
    backgroundColor: GREEN_BG,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 4,
    marginBottom: 18,
  },
  totalLeft: {},
  totalLabel: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: GREEN, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 },
  totalWords: { fontSize: 9, color: GRAY_TEXT, fontStyle: "italic", marginBottom: 8 },
  paidBadge: {
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: "flex-start",
  },
  paidBadgeText: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: GREEN },
  totalValue: { fontSize: 18, fontFamily: "Helvetica-Bold", color: GREEN },

  // ── Payment processing ──
  paySection: { marginBottom: 14 },
  paySectionTitle: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  payTable: { borderWidth: 1, borderColor: BORDER_CLR, borderRadius: 6 },
  payRow: {
    flexDirection: "row",
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eeeeee",
  },
  payKey: { width: 130, fontSize: 9.5, fontFamily: "Helvetica-Bold", color: BLUE },
  payVal: { fontSize: 9.5, color: DARK_TEXT },

  // ── Acknowledgement ──
  ackBox: {
    borderLeftWidth: 3,
    borderLeftColor: BLUE,
    paddingLeft: 10,
    paddingVertical: 2,
    marginBottom: 20,
  },
  ackText: { fontSize: 9.5, color: GRAY_TEXT, lineHeight: 1.6 },
  ackBold: { fontFamily: "Helvetica-Bold", color: DARK_TEXT },

  // ── Footer ──
  footer: { position: "absolute", bottom: 20, left: 52, right: 52 },
  footerLine: { borderBottomWidth: 1, borderBottomColor: BORDER_CLR, marginBottom: 7 },
  footerRow: { flexDirection: "row", justifyContent: "space-between", gap: 20 },
  footerText: { fontSize: 7.5, color: "#999999", lineHeight: 1.5, flex: 1 },
  footerRight: { fontSize: 7.5, color: "#999999", textAlign: "right", width: 180 },
  footerBold: { fontFamily: "Helvetica-Bold", color: "#555555" },
});

// ─── Component ────────────────────────────────────────────────────────────────

const ReceiptPDF = ({
  schoolName,
  schoolLocation,
  period,
  amount,
  paidAt,
  receiptNumber,
  invoiceRef,
}: ReceiptPDFProps) => (
  <Document title={`Official Payment Receipt - ${schoolName}`}>
    <Page size="A4" style={s.page}>

      {/* ── Header ── */}
      <View style={s.header}>
        <View>
          <Text style={s.brandName}>SoftSchool</Text>
          <Text style={s.brandSub}>School Management Software</Text>
          <Text style={s.brandMeta}>www.softschool.ng | softschoole@gmail.com</Text>
          <Text style={s.brandMeta}>Powered by NextEra Digital Solutions Ltd. | RC-8251567</Text>
        </View>
        <View>
          <View style={s.receiptBadge}>
            <Text style={s.receiptBadgeText}>PAYMENT RECEIPT</Text>
          </View>
          <Text style={s.receiptNum}>RECEIPT #: {receiptNumber}</Text>
          <Text style={s.receiptDate}>Date: {formatDate(paidAt)}</Text>
          {invoiceRef ? <Text style={s.receiptInvRef}>Invoice Ref: {invoiceRef}</Text> : null}
        </View>
      </View>

      {/* ── Blue divider ── */}
      <View style={s.divider} />

      {/* ── Received From / Service Description ── */}
      <View style={s.twoCol}>
        <View style={s.infoBox}>
          <Text style={s.infoLabel}>Received From (Bill To)</Text>
          <Text style={s.infoName}>{schoolName}</Text>
          <Text style={s.infoSub}>{schoolLocation}</Text>
        </View>
        <View style={s.infoBox}>
          <Text style={s.infoLabel}>Service Description</Text>
          <Text style={s.infoName}>SoftSchool School Management Software</Text>
          <Text style={s.infoSub}>Subscription Term: {period}</Text>
        </View>
      </View>

      {/* ── Line items table ── */}
      <View style={s.tableHeader}>
        <Text style={s.thDesc}>Description</Text>
        <Text style={s.thTerm}>Academic Term</Text>
        <Text style={s.thAmt}>Amount Paid</Text>
      </View>
      <View style={s.tableRow}>
        <View style={s.tdDescWrap}>
          <Text style={s.tdDescMain}>SoftSchool School Management Software License</Text>
          <Text style={s.tdDescSub}>Full school management portal access and system modules</Text>
        </View>
        <Text style={s.tdTerm}>{period}</Text>
        <Text style={s.tdAmt}>{formatAmount(amount)}</Text>
      </View>

      {/* ── Total Payment Received (green box) ── */}
      <View style={s.totalBlock}>
        <View style={s.totalLeft}>
          <Text style={s.totalLabel}>Total Payment Received</Text>
          <Text style={s.totalWords}>Amount in Words: {amountInWords(amount)}</Text>
          <View style={s.paidBadge}>
            <Text style={s.paidBadgeText}>STATUS: FULLY PAID</Text>
          </View>
        </View>
        <Text style={s.totalValue}>{formatAmount(amount)}</Text>
      </View>

      {/* ── Payment Processing Account Details ── */}
      <View style={s.paySection}>
        <Text style={s.paySectionTitle}>Payment Processing Account Details</Text>
        <View style={s.payTable}>
          <View style={s.payRow}>
            <Text style={s.payKey}>Account Name:</Text>
            <Text style={s.payVal}>NEXTERA DIGITAL SOLUTIONS LIMITED</Text>
          </View>
          <View style={s.payRow}>
            <Text style={s.payKey}>Bank Name:</Text>
            <Text style={s.payVal}>TAJBank</Text>
          </View>
          <View style={s.payRow}>
            <Text style={s.payKey}>Account Number:</Text>
            <Text style={s.payVal}>0012220439</Text>
          </View>
          <View style={[s.payRow, { borderBottomWidth: 0 }]}>
            <Text style={s.payKey}>Payment Channel:</Text>
            <Text style={s.payVal}>Direct Bank Transfer / Settlement Confirmed</Text>
          </View>
        </View>
      </View>

      {/* ── Acknowledgement ── */}
      <View style={s.ackBox}>
        <Text style={s.ackText}>
          <Text style={s.ackBold}>Acknowledgement of Payment: </Text>
          {"This document serves as official confirmation that payment for the SoftSchool subscription ("}
          {period}
          {") for "}
          <Text style={s.ackBold}>{schoolName}</Text>
          {" was made on "}
          <Text style={s.ackBold}>{formatDate(paidAt)}</Text>
          {" and has been received in full by NextEra Digital Solutions Ltd. We appreciate your continued partnership!"}
        </Text>
      </View>

      {/* ── Footer ── */}
      <View style={s.footer} fixed>
        <View style={s.footerLine} />
        <View style={s.footerRow}>
          <Text style={s.footerText}>
            {"Offices: Police Roundabout, Items Seven Compound, Yola Road, opp. Federal Secretariat, Jimeta, Adamawa State\nKaduna: No. 6A Surami Road, Unguwan Rimi"}
          </Text>
          <View>
            <Text style={s.footerRight}>
              <Text style={s.footerBold}>SoftSchool</Text>
              {" is a product of NextEra Digital Solutions Ltd."}
            </Text>
            <Text style={s.footerRight}>Official Payment Receipt</Text>
          </View>
        </View>
      </View>

    </Page>
  </Document>
);

export default ReceiptPDF;
