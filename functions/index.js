const { onCall, onRequest } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions");
const { defineString } = require("firebase-functions/params");
const admin = require("firebase-admin");
const crypto = require("crypto");

admin.initializeApp();
const db = admin.firestore();
setGlobalOptions({ maxInstances: 10 });

// ==================== CyberSource Parameters ====================
const accessKey = defineString("CYBERSOURCE_API_KEY");
const profileId = defineString("CYBERSOURCE_PROFILE_ID");
const secretKey = defineString("CYBERSOURCE_SHARED_SECRET");
const host = defineString("CYBERSOURCE_HOST", { default: "testsecureacceptance.cybersource.com" });
const returnUrl = defineString("RETURN_URL");

// Helper: build the string to be signed
const buildSignString = (fields, signedFieldNames) => {
  const signedFields = signedFieldNames.split(",");
  return signedFields.map(field => `${field}=${fields[field]}`).join(",");
};

// ==================== 1. Initiate Hosted Checkout ====================
exports.initiateCyberSourcePayment = onCall({ cors: true }, async (request) => {
  const { orderId, amount, currency, email, phone, fullName } = request.data;

  const orderRef = db.collection("Orders").doc(orderId);
  const orderSnap = await orderRef.get();
  if (!orderSnap.exists) throw new Error("Order not found");
  if (orderSnap.data().paymentStatus === "paid") throw new Error("Order already paid");

  const nameParts = fullName.trim().split(" ");
  const firstName = nameParts[0] || fullName;
  const lastName = nameParts.slice(1).join(" ") || fullName;

  const fields = {
    access_key: accessKey.value(),
    profile_id: profileId.value(),
    transaction_uuid: orderId,
    signed_field_names: "access_key,profile_id,transaction_uuid,signed_field_names,unsigned_field_names,signed_date_time,locale,transaction_type,reference_number,amount,currency,payment_method,bill_to_forename,bill_to_surname,bill_to_email,bill_to_phone,bill_to_address_line1,bill_to_address_city,bill_to_address_state,bill_to_address_postal_code,bill_to_address_country,override_custom_receipt_page,override_custom_cancel_page",
    unsigned_field_names: "",
    signed_date_time: new Date().toISOString().replace(/\.\d{3}Z/, 'Z'),
    locale: "en",
    transaction_type: "sale",
    reference_number: orderId,
    amount: amount.toString(),
    currency: currency,
    payment_method: "card",
    bill_to_forename: firstName,
    bill_to_surname: lastName,
    bill_to_email: email,
    bill_to_phone: phone || "",
    bill_to_address_line1: "N/A",
    bill_to_address_city: "Nairobi",
    bill_to_address_state: "",
    bill_to_address_postal_code: "",
    bill_to_address_country: "KE",
    override_custom_receipt_page: `${returnUrl.value()}?orderId=${orderId}`,
    override_custom_cancel_page: `${returnUrl.value()}?cancel=true&orderId=${orderId}`,
  };

  const signedFieldNames = fields.signed_field_names;
  const signString = buildSignString(fields, signedFieldNames);
  const signature = crypto
    .createHmac("sha256", secretKey.value())
    .update(signString)
    .digest("base64");

  fields.signature = signature;

  await orderRef.update({ cybersourceStatus: "PENDING" });

  return {
    formUrl: `https://${host.value()}/pay`,
    fields: fields,
  };
});

// ==================== 2. Return URL Handler (Optional) ====================
exports.cyberSourceReturn = onRequest({ cors: true }, async (req, res) => {
  // CyberSource POSTs to this endpoint with payment result
  const { orderId, decision, transactionId } = req.body;
  if (!orderId) return res.status(400).send("Missing orderId");

  const orderRef = db.collection("Orders").doc(orderId);
  const orderSnap = await orderRef.get();
  if (!orderSnap.exists) return res.status(404).send("Order not found");

  if (decision === "ACCEPT") {
    await orderRef.update({
      paymentStatus: "paid",
      paidAt: admin.firestore.FieldValue.serverTimestamp(),
      cybersourceTransactionId: transactionId,
    });
  } else {
    await orderRef.update({ paymentStatus: "failed", failureReason: decision });
  }

  // Redirect back to checkout page with query parameters
  res.redirect(`${returnUrl.value()}?orderId=${orderId}&status=${decision}`);
});