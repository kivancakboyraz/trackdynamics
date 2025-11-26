import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, company, subject, message } = body;

    // Env değişkenleri kontrol
    if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
      console.error("MAIL_USER veya MAIL_PASS env değişkeni yok!");
      return new Response(
        JSON.stringify({
          success: false,
          error: "Sunucu mail ayarları eksik (env).",
        }),
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Bağlantı testi (isteğe bağlı ama hata yakalamak için iyi)
    await transporter.verify();

    await transporter.sendMail({
      from: `"TrackDynamics İletişim" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_USER, // ✅ ALICI: kendi adresimiz
      replyTo: email,            // Cevapla deyince formdaki mail açılır
      subject: `Yeni İletişim Formu: ${subject || "Konu belirtilmemiş"}`,
      html: `
        <h2>Yeni İletişim Mesajı</h2>
        <p><strong>Ad Soyad:</strong> ${name}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone || "-"}</p>
        <p><strong>Şirket:</strong> ${company || "-"}</p>
        <p><strong>Konu:</strong> ${subject || "-"}</p>
        <p><strong>Mesaj:</strong><br/>${(message || "").replace(
          /\n/g,
          "<br/>"
        )}</p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error("📨 /api/sendMail HATASI:", err);
    return new Response(
      JSON.stringify({ success: false, error: "Mail gönderilemedi." }),
      { status: 500 }
    );
  }
}
