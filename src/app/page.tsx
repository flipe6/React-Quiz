import { Question } from "@/components/Question"
import { questions } from "@/data/questions"

const Page = () => {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <Question
        question={questions}
      />
    </div>
  )
}
export default Page