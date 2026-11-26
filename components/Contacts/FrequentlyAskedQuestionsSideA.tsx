import { Accordion,AccordionContent,AccordionItem,AccordionTrigger } from "@/components/ui/accordion"

const items = [
  {
    value: "response-time",
    trigger: "Как часто вы отвечаете на вопрос?",
    content:
      "Обычно мы отвечаем на сообщения в течение одного часа. После получения заявки изучаем ваш запрос, уточняем детали и связываемся с вами, чтобы обсудить проект, сроки и стоимость.",
  },
  {
    value: "preliminary-cost",
    trigger: "Можно ли получить предварительную оценку стоимости?",
    content:
      "Да, после обсуждения ваших задач и требований мы сможем предоставить предварительную оценку стоимости проекта.",
  },
  {
    value: "geography",
    trigger: "Вы работаете только с компаниями из Актобе?",
    content:
      "Нет, мы работаем с клиентами из любых городов и стран — всё взаимодействие можно организовать онлайн.",
  },
]

export default function FrequentlyAskedQuestionsSideA() {
  return (
    <Accordion
      className="bg-white dark:bg-[#2a2a2c]"
      defaultValue={["notifications"]}
    >
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
