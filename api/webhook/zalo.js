export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(200).send("Zalo Webhook OK");
    }

    const data = req.body;
    console.log("Zalo gửi sang:", JSON.stringify(data, null, 2));

    // TODO: xử lý logic tại đây

    return res.status(200).json({ success: true });
}
