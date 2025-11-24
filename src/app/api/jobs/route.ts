import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const jobs = await prisma.jobApplication.findMany({
      where: {
        status: {
          not: 'Deleted by User' 
        }
      },
      orderBy: { dateApplied: 'desc' }
    });
    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({ error: "Error fetching jobs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { company, position, status, notes } = body;
    const newJob = await prisma.jobApplication.create({
      data: {
        company,
        position,
        status,
        notes: notes || "",
      },
    });
    
    return NextResponse.json(newJob, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Error creating job" }, { status: 500 });
  }
}   