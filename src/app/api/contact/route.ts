import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer'; // [ACCIÓN 1]: Nodemailer importado

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // 1. Extracción y Validación de datos
        const { agencyName, name, email, phone, organization } = data;

        if (!agencyName || !email || !name) {
            return new NextResponse('Faltan datos requeridos (agencia, nombre, email).', { status: 400 });
        }

        // 2. Configurar el transportador de correo (¡USANDO .env.local!)
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: Number(process.env.EMAIL_PORT),
            secure: true, // Debe ser 'true' si el puerto es 465 (SSL), 'false' para TLS (587)
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // 3. Construir el contenido del correo para Coconot
        const emailContent = `
        Agencia de Interés: ${agencyName}
        Nombre del Cliente: ${name}
        Correo Electrónico del Cliente: ${email}
        Teléfono: ${phone || 'No proporcionado'}
        Organización: ${organization || 'No proporcionado'}

        ---
        Solicito formalmente que Coconot me ponga en contacto con esta agencia.
        `.trim();

        const mailOptions = {
            from: process.env.EMAIL_USER, // El correo configurado para enviar
            to: 'paolohinojosa90@gmail.com', // El destinatario final: Coconot
            subject: `[COCONOT] Petición de Contacto con Agencia: ${agencyName}`,
            text: emailContent,
        };

        // 4. Enviar el correo REAL
        const info = await transporter.sendMail(mailOptions);
        console.log('Correo enviado con ID: %s', info.messageId); // Log de confirmación

        // 5. Devolver éxito
        return NextResponse.json({ success: true, message: 'Correo enviado.' }, { status: 200 });

    } catch (error: any) {
        console.error('FATAL ERROR en el envío de Nodemailer:', error);

        // Devolver un error específico si las credenciales fallaron
        if (error.code === 'EAUTH') {
            return new NextResponse('Error de Autenticación. Por favor, revisa EMAIL_USER y EMAIL_PASS en .env.local.', { status: 500 });
        }

        return new NextResponse(`Error interno del servidor al enviar correo: ${error instanceof Error ? error.message : 'Error desconocido'}`, { status: 500 });
    }
}
