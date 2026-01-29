export default async function handler(req, res) {
    // Cho Zalo qua luôn, KHÔNG kiểm tra gì cả
    if (req.method !== "POST") {
        return res.status(200).send("OK");
    }

    // LOG TOÀN BỘ BODY
    console.log("ZALO BODY:", JSON.stringify(req.body, null, 2));

    // Trả 200 để Zalo không retry
    return res.status(200).json({ ok: true });
}
