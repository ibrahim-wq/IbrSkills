import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function POST(
  request: Request
) {

  try {


    const body = await request.json();


    const {
      quizId,
      answers,
    } = body;



    if (!quizId || !answers) {

      return NextResponse.json(
        {
          success:false,
          error:"Invalid data",
        },
        {
          status:400,
        }
      );

    }





    const quiz = await prisma.quiz.findUnique({

      where:{
        id:quizId,
      },


      include:{


        questions:{


          include:{


            options:true,


          },


        },


      },


    });





    if(!quiz){


      return NextResponse.json(

        {
          success:false,
          error:"Quiz not found",
        },

        {
          status:404,
        }

      );


    }







    let correctAnswers = 0;





    quiz.questions.forEach((question)=>{


      const userAnswer = answers.find(

        (answer:any)=>

          answer.questionId === question.id

      );




      const correctOption = question.options.find(

        option => option.isCorrect

      );





      if(

        userAnswer?.optionId === correctOption?.id

      ){

        correctAnswers++;

      }



    });







    const totalQuestions = quiz.questions.length;





    const score = Math.round(

      (correctAnswers / totalQuestions) * 100

    );






    const passed = score >= quiz.passingMarks;







    return NextResponse.json({

      success:true,


      data:{


        correctAnswers,


        totalQuestions,


        score,


        passed,


      },


    });





  }

  catch(error){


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