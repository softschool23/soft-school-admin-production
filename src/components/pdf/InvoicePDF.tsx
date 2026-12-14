import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface InvoicePDFProps {
  schoolName: string;
  schoolLocation: string;
  period: string;
  amount: number;
  dueAt: string;
  createdAt: string;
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

const BLUE       = "#1565C0"; // SoftSchool brand blue (matches image)
const DARK_TEXT  = "#1a1a1a";
const GRAY_TEXT  = "#555555";
const LIGHT_GRAY = "#f7f8fa";
const BORDER_CLR = "#d0d0d0";
const WHITE      = "#ffffff";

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
  brandMeta: { fontSize: 8.5, color: GRAY_TEXT, marginTop: 2, lineHeight: 1.6 },
  invoiceTitle: { fontSize: 26, fontFamily: "Helvetica-Bold", color: DARK_TEXT, textAlign: "right" },
  invoiceDate: { fontSize: 9, color: GRAY_TEXT, textAlign: "right", marginTop: 5 },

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
  infoSub: { fontSize: 9.5, color: GRAY_TEXT },

  // ── Amount block ──
  amountBlock: {
    backgroundColor: BLUE,
    borderRadius: 6,
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  amountLeft: {},
  amountLabel: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: WHITE,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  amountWords: { fontSize: 9, color: "#cce3ff", fontStyle: "italic" },
  amountValue: { fontSize: 30, fontFamily: "Helvetica-Bold", color: WHITE },

  // ── Description box ──
  sectionBox: {
    borderWidth: 1,
    borderColor: BORDER_CLR,
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT, marginBottom: 7 },
  sectionBody: { fontSize: 9.5, color: GRAY_TEXT, lineHeight: 1.6 },

  // ── Payment info table ──
  paymentIntro: { fontSize: 9.5, color: GRAY_TEXT, marginBottom: 12, lineHeight: 1.5 },
  paymentRow: {
    flexDirection: "row",
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#eeeeee",
  },
  paymentKey: { fontSize: 9.5, color: BLUE, fontFamily: "Helvetica-Bold", width: 130 },
  paymentVal: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK_TEXT },

  // ── Thank you ──
  thankYou: {
    textAlign: "center",
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: BLUE,
    marginTop: 10,
    marginBottom: 10,
  },

  // ── Footer ──
  footer: { position: "absolute", bottom: 20, left: 52, right: 52 },
  footerLine: { borderBottomWidth: 1, borderBottomColor: BORDER_CLR, marginBottom: 7 },
  footerRow: { flexDirection: "row", justifyContent: "space-between" },
  footerText: { fontSize: 7.5, color: "#999999", lineHeight: 1.5 },
  footerRight: { fontSize: 7.5, color: "#999999" },
});

// ─── Component ────────────────────────────────────────────────────────────────

const InvoicePDF = ({ schoolName, schoolLocation, period, amount, dueAt, createdAt }: InvoicePDFProps) => (
  <Document title={`SoftSchool Invoice - ${schoolName}`}>
    <Page size="A4" style={s.page}>

      {/* ── Header ── */}
      <View style={s.header}>
        <View>
          <Text style={s.brandName}>SoftSchool</Text>
          <Text style={s.brandMeta}>www.softschool.ng</Text>
          <Text style={s.brandMeta}>softschoole@gmail.com</Text>
          <Text style={s.brandMeta}>Powered by NextEra Digital Solutions Ltd. | RC-8251567</Text>
        </View>
        <View>
          <Text style={s.invoiceTitle}>INVOICE</Text>
          <Text style={s.invoiceDate}>Date: {formatDate(createdAt)}</Text>
        </View>
      </View>

      {/* ── Blue divider ── */}
      <View style={s.divider} />

      {/* ── Bill To / Service ── */}
      <View style={s.twoCol}>
        <View style={s.infoBox}>
          <Text style={s.infoLabel}>Bill To</Text>
          <Text style={s.infoName}>{schoolName}</Text>
          <Text style={s.infoSub}>{schoolLocation}</Text>
        </View>
        <View style={s.infoBox}>
          <Text style={s.infoLabel}>Service</Text>
          <Text style={s.infoName}>SoftSchool School Management Software</Text>
          <Text style={s.infoSub}>Subscription Fee</Text>
        </View>
      </View>

      {/* ── Total Amount Due ── */}
      <View style={s.amountBlock}>
        <View style={s.amountLeft}>
          <Text style={s.amountLabel}>Total Amount Due</Text>
          <Text style={s.amountWords}>Amount in Words: {amountInWords(amount)}</Text>
        </View>
        <Text style={s.amountValue}>{formatAmount(amount)}</Text>
      </View>

      {/* ── Invoice Description ── */}
      <View style={s.sectionBox}>
        <Text style={s.sectionTitle}>INVOICE DESCRIPTION</Text>
        <Text style={s.sectionBody}>
          This invoice covers the SoftSchool subscription for {period}.
        </Text>
      </View>

      {/* ── Payment Information ── */}
      <View style={s.sectionBox}>
        <Text style={s.sectionTitle}>PAYMENT INFORMATION</Text>
        <Text style={s.paymentIntro}>
          {"Kindly arrange payment of the total invoiced amount of "}
          <Text style={{ fontFamily: "Helvetica-Bold", color: DARK_TEXT }}>{formatAmount(amount)}</Text>
          {" to the bank account specified below:"}
        </Text>
        <View style={s.paymentRow}>
          <Text style={s.paymentKey}>Account Name</Text>
          <Text style={s.paymentVal}>NEXTERA DIGITAL SOLUTIONS LIMITED</Text>
        </View>
        <View style={s.paymentRow}>
          <Text style={s.paymentKey}>Account Number</Text>
          <Text style={s.paymentVal}>0012220439</Text>
        </View>
        <View style={[s.paymentRow, { borderBottomWidth: 0 }]}>
          <Text style={s.paymentKey}>Bank Name</Text>
          <Text style={s.paymentVal}>TAJBank</Text>
        </View>
      </View>

      {/* ── Thank you ── */}
      <Text style={s.thankYou}>Thank you for choosing SoftSchool!</Text>

      {/* ── Footer ── */}
      <View style={s.footer} fixed>
        <View style={s.footerLine} />
        <View style={s.footerRow}>
          <Text style={s.footerText}>
            {"Offices: Police Roundabout, Items Seven Compound, Yola Road, opposite Federal Secretariat, Jimeta, Adamawa State;\nNo. 6A Surami Road, Unguwan Rimi, Kaduna State."}
          </Text>
          <Text style={s.footerRight}>SoftSchool {"\u00A9"} {new Date().getFullYear()}</Text>
        </View>
      </View>

    </Page>
  </Document>
);

export default InvoicePDF;
