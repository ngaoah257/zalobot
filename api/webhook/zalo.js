export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(200).send("OK");
    }

    // LOG TOÀN BỘ BODY ZALO GỬI SANG
    console.log("ZALO BODY:", JSON.stringify(req.body, null, 2));

    // LUÔN trả 200 để Zalo không retry
    return res.status(200).json({ ok: true });
}
