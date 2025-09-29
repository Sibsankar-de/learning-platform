export const passwordResetEmailHTML = ({ client_uri, userName, email, token }: Record<string, any>) => {
    const reset_link = `${client_uri}/account/reset-password?tab=reset&token=${token}&email=${email}`;
    return `
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>QuroNest — Password Reset</title>
  <style>
    /* General reset */
    body,table,td,a{ -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table,td{ mso-table-lspace:0pt; mso-table-rspace:0pt; }
    img{ -ms-interpolation-mode:bicubic; }
    img{ border:0; height:auto; line-height:100%; outline:none; text-decoration:none; }
    table{ border-collapse:collapse !important; }
    body{ margin:0; padding:0; width:100% !important; height:100% !important; }

    /* Container */
    .email-wrapper{ width:100%; background-color:#f4f6f8; padding:24px 0; }
    .email-content{ max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; }

    /* Header */
    .email-header{ padding:20px 24px; text-align:center; background:linear-gradient(90deg,#3b82f6,#7c3aed); color:#ffffff; }
    .brand-logo{ display:block; margin:0 auto 12px; max-height:48px; }
    .brand-name{ font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; font-size:30px; font-weight:700; letter-spacing:0.2px; background: linear-gradient(135deg, #9054ff 0%, #e5bfff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

    /* Body */
    .email-body{ padding:28px 24px; font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; color:#333333; font-size:16px; line-height:1.5; }
    .preheader{ display:none !important; visibility:hidden; opacity:0; color:transparent; height:0; width:0; }
    .greeting{ font-size:18px; font-weight:600; margin-bottom:8px; }
    .lead{ margin:12px 0 20px; color:#555; }

    /* Button */
    .btn-wrap{ text-align:center; margin:20px 0; }
    .btn{ display:inline-block; padding:12px 22px; border-radius:8px; background:#0b63ff; color:#ffffff; text-decoration:none; font-weight:600; font-size:16px; }
    .btn.secondary{ background:#e6eefc; color:#0b63ff; }

    /* Small note */
    .muted{ color:#888d93; font-size:13px; }

    /* Footer */
    .email-footer{ padding:18px 24px; font-size:13px; color:#9aa0a6; text-align:center; }

    /* Responsive */
    @media only screen and (max-width:480px){
      .email-content{ margin:0 12px; }
      .email-body{ padding:20px 16px; }
      .email-header{ padding:16px 16px; }
    }
  </style>
</head>
<body>
  <!-- Preheader text (shows in inbox preview) -->
  <div class="preheader">Reset your QuroNest password — a secure link inside. This link expires in 1 hour.</div>

  <table class="email-wrapper" width="100%" cellpadding="0" cellspacing="0" role="presentation">
    <tr>
      <td align="center">
        <table class="email-content" width="100%" cellpadding="0" cellspacing="0" role="presentation">

          <!-- Header -->
          <tr>
            <td class="email-header">
              <img src="https://res.cloudinary.com/denjnvjas/image/upload/v1759164293/quronest/lecture-audios/quronest-logo_ladiux.png" alt="QuroNest" class="brand-logo" style="display:block;" />
              <div class="brand-name">QuroNest</div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="email-body">
              <div style="text-align:left;">
                <p class="greeting">Hi ${userName},</p>
                <p class="lead">We received a request to reset the password for your QuroNest account. Click the button below to choose a new password. This link will expire in <strong>1 hour</strong> for your security.</p>

                <div class="btn-wrap">
                  <a href="${reset_link}" class="btn" target="_blank" rel="noopener">Reset my password</a>
                </div>

                <p class="muted">If the button above doesn't work, copy and paste the link below into your browser:</p>
                <p style="word-break:break-all; font-size:13px; color:#0b63ff;">${reset_link}</p>

                <p class="muted">If you didn't request a password reset, you can safely ignore this email — your password will remain unchanged. If you think someone else is trying to access your account, please contact our support team immediately.</p>

                <p style="margin-top:20px;">Thanks,<br><strong>The QuroNest Team</strong></p>

                <hr style="border:none; border-top:1px solid #eef2f7; margin:22px 0;" />

                <p class="muted">Need help? Contact us at <a href="mailto:support@quronest.com" style="color:#0b63ff; text-decoration:none;">support@quronest.com</a></p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="email-footer">
              <div>QuroNest • Building smarter learning experiences</div>
              <div style="margin-top:8px;">© <span id="year">2025</span> QuroNest. All rights reserved.</div>
              <div style="margin-top:8px;">If you did not request this, please ignore. <br/>To unsubscribe from these emails, manage your preferences in your account.</div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

  <!-- Optional small script to keep year up to date when testing in browser (won't run in most email clients) -->
  <script>
    try{ document.getElementById('year').textContent = new Date().getFullYear(); } catch(e){}
  </script>
</body>
</html>
`
}