<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>

<body style="margin:0;padding:0;background:#f5efe8;font-family:Arial,Helvetica,sans-serif;color:#3b2a20;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                    style="max-width:520px;background:#ffffff;border-radius:12px;">
                    <tr>
                        <td align="center" style="padding:28px 32px 16px;border-bottom:1px solid #eee3d8;">
                            @if (file_exists(public_path('logo-navbar-v2.png')))
                                <img src="{{ $message->embed(public_path('logo-navbar-v2.png')) }}" alt="Kiat Coffee"
                                    width="160" style="display:block;max-width:100%;height:auto;">
                            @else
                                <strong style="font-size:22px;">Kiat Coffee</strong>
                            @endif
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:28px 32px;font-size:15px;line-height:1.6;">
                            <h1 style="margin:0 0 16px;font-size:20px;">{{ $title }}</h1>
                            <p>Halo {{ $name }},</p>
                            <p>{{ $intro }}</p>
                            <p style="text-align:center;margin:28px 0;">
                                <a href="{{ $url }}"
                                    style="display:inline-block;background:#6f4e37;color:#ffffff;text-decoration:none;padding:13px 28px;border-radius:8px;font-weight:bold;">{{ $button }}</a>
                            </p>
                            <p>Link ini berlaku selama {{ $expire }} menit. Kalau kamu tidak merasa memintanya,
                                abaikan saja email ini.</p>
                            <p style="font-size:12px;color:#8a7668;word-break:break-all;">Tombol tidak berfungsi? Buka
                                link ini:<br><a href="{{ $url }}"
                                    style="color:#6f4e37;">{{ $url }}</a></p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center"
                            style="padding:16px;font-size:12px;color:#8a7668;border-top:1px solid #eee3d8;">
                            &copy; {{ date('Y') }} Kiat Coffee
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
