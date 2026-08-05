import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function POST(
  request: Request
) {

  try {


    const body = await request.json();


    const {
      userId,
      lessonId,
    } = body;




    if (!userId || !lessonId) {

      return NextResponse.json(
        {
          success:false,
          error:"userId and lessonId are required",
        },
        {
          status:400,
        }
      );

    }







    const progress = await prisma.userProgress.upsert({

      where: {

        userId_lessonId: {

          userId,

          lessonId,

        },

      },


      update: {

        completed:true,

        percentage:100,

        completedAt:new Date(),

        lastOpenedAt:new Date(),

      },



      create: {

        userId,

        lessonId,

        completed:true,

        percentage:100,

        completedAt:new Date(),

        lastOpenedAt:new Date(),

      },


    });






    return NextResponse.json({

      success:true,

      message:"Lesson completed successfully",

      data:progress,

    });






  }

  catch(error){


    console.error(error);



    return NextResponse.json(

      {

        success:false,

        error:String(error),

      },

      {

        status:500,

      }

    );


  }


}