import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {

  try {


    const { id } = await context.params;



    const quiz = await prisma.quiz.findUnique({

      where: {
        lessonId: id,
      },


      include: {

        questions: {

          orderBy: {
            order: "asc",
          },


          include: {

            options: true,

          },

        },

      },

    });





    if (!quiz) {

      return NextResponse.json(

        {
          success: false,
          error: "Quiz not found",
        },

        {
          status: 404,
        }

      );

    }






    return NextResponse.json({

      success: true,

      data: quiz,

    });





  } catch (error) {


    return NextResponse.json(

      {
        success: false,
        error: String(error),
      },

      {
        status: 500,
      }

    );


  }

}