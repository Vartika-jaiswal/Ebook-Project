export const forgotPasswordTemplate = (fullname:string,link:string) =>{
    return(
        `
        <!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <title>Reset Your Password</title>
            </head>
            
            <body style="margin:0; padding:0; background-color:#f4f6f8; font-family: Arial, sans-serif;">
            
            <table align="center" width="100%" cellpadding="0" cellspacing="0" style="padding:20px;">
                <tr>
                <td align="center">
            
                    <!-- Main Container -->
                    <table width="500" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.05); overflow:hidden;">
            
                    <!-- Header -->
                    <tr>
                        <td style="background:#2e6cf6; padding:20px; text-align:center; color:#ffffff;">
                        <h2 style="margin:0;">Reset Your Password</h2>
                        </td>
                    </tr>
            
                    <!-- Body -->
                    <tr>
                        <td style="padding:30px; color:#333333; font-size:14px; line-height:1.6;">
            
                        <p>Hi <strong>${fullname}</strong>,</p>
            
                        <p>
                            We received a request to reset your password. Click the button below to set a new password.
                        </p>
            
                        <!-- Button -->
                        <p style="text-align:center; margin:30px 0;">
                            <a href="${link}" 
                            style="background:#2e6cf6; color:#ffffff; text-decoration:none; padding:12px 25px; border-radius:5px; display:inline-block; font-weight:bold;">
                            Reset Password
                            </a>
                        </p>
            
                        <p>
                            If you did not request this, please ignore this email. Your password will remain unchanged.
                        </p>
            
                        <p style="margin-top:30px;">
                            Thanks,<br>
                            <strong>Ebook Team</strong>
                        </p>
            
                        </td>
                    </tr>
            
                    <!-- Footer -->
                    <tr>
                        <td style="background:#f4f6f8; padding:15px; text-align:center; font-size:12px; color:#888;">
                        © 2026 Your Company. All rights reserved.
                        </td>
                    </tr>
            
                    </table>
            
                </td>
                </tr>
            </table>
            
            </body>
            </html>
        `
    )
}