import FrequentlyAskedQuestionsSideA from "./FrequentlyAskedQuestionsSideA"
import FrequentlyAskedQuestionsSideB from "./FrequentlyAskedQuestionsSideB"
import Typewriter from "../Animate/Typewriter"
export default function FrequentlyAskedQuestions() {
  return (
            <section className="flex flex-col my-5 mt-[50px] mb-10 mx-3">
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
              <Typewriter text="Часто задаваемые вопросы"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Ответы на популярные вопросы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-5">
                <FrequentlyAskedQuestionsSideA/>
                <FrequentlyAskedQuestionsSideB/>
            </div>
        </section>
  )
}
