export async function POST(request) {
  try {
    const body = await request.json();
    const required = ['fullName', 'workEmail', 'companyName', 'teamSize'];

    const missing = required.filter((field) => !body[field] || !String(body[field]).trim());
    if (missing.length > 0) {
      return Response.json(
        { success: false, message: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    return Response.json(
      { success: true, message: 'Our team will contact you shortly!' },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { success: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
