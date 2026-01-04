import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        // Basic validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        // TODO: Implement actual email sending logic here
        // Options include:
        // 1. Resend (https://resend.com) - Free tier available
        // 2. SendGrid
        // 3. Nodemailer
        // 4. Save to database/file for manual review

        // For now, just log it (user can implement email service later)
        console.log('Contact form submission:', { name, email, subject, message });

        return NextResponse.json(
            { success: true, message: 'Message received successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to process request' },
            { status: 500 }
        );
    }
}
