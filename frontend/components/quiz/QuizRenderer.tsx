"use client";

import { useState } from "react";


type Option = {
  id: string;
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};


type Question = {
  id: string;
  questionEn: string;
  questionUr: string;
  options: Option[];
};


type Quiz = {
  id: string;
  titleEn: string;
  titleUr: string;
  passingMarks: number;
  questions: Question[];
};




export default function QuizRenderer({

  quiz,

}: {

  quiz: Quiz;

}) {


  const [answers, setAnswers] = useState<
    Record<string, string>
  >({});



  const [result, setResult] = useState<any>(null);



  const [loading, setLoading] = useState(false);






  function selectAnswer(

    questionId: string,

    optionId: string

  ) {


    setAnswers({

      ...answers,

      [questionId]: optionId,

    });


  }







  async function submitQuiz() {


    try {


      setLoading(true);




      const answerArray = Object.entries(answers)
        .map(([questionId, optionId]) => ({

          questionId,

          optionId,

        }));






      const response = await fetch(

        "/api/quiz/submit",

        {

          method: "POST",

          headers: {

            "Content-Type": "application/json",

          },

          body: JSON.stringify({

            quizId: quiz.id,

            answers: answerArray,

          }),

        }

      );






      const data = await response.json();





      if (data.success) {


        setResult(data.data);


      }



    } catch(error) {


      console.error(error);



    } finally {


      setLoading(false);


    }


  }








  return (


    <section className="mt-12 border rounded-xl p-6">



      <h2 className="text-3xl font-bold">

        {quiz.titleEn}

      </h2>



      <h3 className="text-2xl mb-8">

        {quiz.titleUr}

      </h3>






      <div className="space-y-8">



        {quiz.questions.map((question)=>(


          <div

            key={question.id}

            className="border rounded-lg p-5"

          >



            <h4 className="text-xl font-semibold">

              {question.questionEn}

            </h4>



            <p

              dir="rtl"

              className="mt-2"

            >

              {question.questionUr}

            </p>






            <div className="mt-5 space-y-3">



              {question.options.map((option)=>(



                <label

                  key={option.id}

                  className="block border rounded p-3 cursor-pointer"

                >



                  <input


                    type="radio"


                    name={question.id}


                    checked={
                      answers[question.id] === option.id
                    }


                    onChange={()=>


                      selectAnswer(

                        question.id,

                        option.id

                      )


                    }


                  />





                  <span className="ml-3">


                    {option.optionEn}


                    <br />


                    <span dir="rtl">

                      {option.optionUr}

                    </span>


                  </span>




                </label>



              ))}



            </div>




          </div>



        ))}



      </div>







      <button


        onClick={submitQuiz}


        disabled={loading}


        className="mt-8 px-6 py-3 border rounded-lg"


      >


        {loading

          ? "Checking..."

          : "Submit Quiz"

        }



      </button>









      {result && (


        <div className="mt-8 border rounded-lg p-5">


          <h3 className="text-2xl font-bold">

            Quiz Result

          </h3>




          <p className="mt-3">

            Correct Answers:

            {" "}

            {result.correctAnswers}

            /

            {result.totalQuestions}

          </p>




          <p>

            Score:

            {" "}

            {result.score}%

          </p>





          <p className="font-bold">


            {result.passed

              ? "✅ Passed"

              : "❌ Failed"

            }


          </p>



        </div>


      )}






    </section>


  );


}