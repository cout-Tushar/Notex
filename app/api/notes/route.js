import { NextResponse } from 'next/server';
import connectDB from '@/app/lib/mongodb';
import Note from '@/app/lib/models/Note';

// GET /api/notes - Fetch all notes
export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find({}).sort({ updatedAt: -1 }).lean();
    
    return NextResponse.json({
      success: true,
      data: notes,
    });
  } catch (error) {
    console.error('GET /api/notes error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch notes',
      },
      { status: 500 }
    );
  }
}

// POST /api/notes - Create a new note
export async function POST(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validation
    if (!body.title || !body.content) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title and content are required',
        },
        { status: 400 }
      );
    }

    if (body.title.length > 200) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title cannot exceed 200 characters',
        },
        { status: 400 }
      );
    }

    if (body.content.length > 10000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Content cannot exceed 10000 characters',
        },
        { status: 400 }
      );
    }

    const note = await Note.create({
      title: body.title.trim(),
      content: body.content.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        data: note,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/notes error:', error);
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create note',
      },
      { status: 500 }
    );
  }
}