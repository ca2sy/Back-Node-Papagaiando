import nodemailer from "nodemailer";
import { LOGO_PAPAGAIANDO_BASE64 } from "../assets/logo";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 10_000,
});

const AZUL = "#2a5bbd";
const AZUL_ESCURO = "#1f3f80";
const CLARO = "#f8f5f3";
const FONTE = "'Poppins', Arial, Helvetica, sans-serif";

function emailRecuperacaoSenha(link: string): string {
  return `
    <body style="margin:0; padding:0; background:${AZUL};">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${AZUL};">
        <tr>
          <td align="center" style="padding:48px 16px;">
            <table role="presentation" width="100%" style="max-width:420px;" cellpadding="0" cellspacing="0">
              <tr>
                <td align="center" style="padding-bottom:28px;">
                  <img
                    src="cid:papagaiando-logo"
                    width="92"
                    height="92"
                    alt="Papagaiando"
                    style="display:block; border-radius:22px; border:4px solid #ffffff;"
                  />
                </td>
              </tr>
              <tr>
                <td style="background:${CLARO}; border-radius:28px; padding:40px 32px; font-family:${FONTE}; text-align:center;">
                  <h1 style="margin:0 0 4px; font-size:28px; font-weight:700; color:${AZUL}; letter-spacing:-0.02em;">
                    Papagaiando
                  </h1>
                  <p style="margin:0 0 28px; font-size:13px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:${AZUL}99;">
                    Recuperação de senha
                  </p>
                  <p style="margin:0 0 28px; font-size:16px; line-height:1.6; color:${AZUL_ESCURO};">
                    Recebemos um pedido para redefinir a senha da sua conta.
                    Toque no botão abaixo para escolher uma nova senha.
                  </p>
                  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
                    <tr>
                      <td align="center" style="border-radius:14px; background:${AZUL};">
                        <a
                          href="${link}"
                          style="display:inline-block; color:#ffffff; font-family:${FONTE}; font-size:16px; font-weight:600; text-decoration:none; padding:15px 36px; border-radius:14px;"
                        >
                          Redefinir minha senha
                        </a>
                      </td>
                    </tr>
                  </table>
                  <hr style="border:none; border-top:1px solid ${AZUL}26; margin:0 0 20px;" />
                  <p style="margin:0; font-size:13px; line-height:1.6; color:${AZUL_ESCURO}99;">
                    Esse link vale por 1 hora e só funciona uma vez.<br />
                    Se você não pediu isso, pode ignorar este email — sua
                    senha continua a mesma.
                  </p>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding-top:24px; font-family:${FONTE}; font-size:12px; color:#ffffffb3;">
                  Papagaiando — comunicação alternativa e aumentativa
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  `;
}

export async function enviarEmailRecuperacaoSenha(
  destinatario: string,
  token: string,
): Promise<void> {
  const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
  const link = `${frontendUrl}/redefinir-senha?token=${token}`;

  await transporter.sendMail({
    from: `Papagaiando <${process.env.SMTP_USER}>`,
    to: destinatario,
    subject: "Recuperação de senha - Papagaiando",
    html: emailRecuperacaoSenha(link),
    attachments: [
      {
        filename: "papagaiando.jpg",
        content: Buffer.from(LOGO_PAPAGAIANDO_BASE64, "base64"),
        cid: "papagaiando-logo",
        contentType: "image/jpeg",
        contentDisposition: "inline",
      },
    ],
  });
}
