import { Accordion,AccordionContent,AccordionItem,AccordionTrigger } from "@/components/ui/accordion"

const items = [
  {
    value: "contract",
    trigger: "Вы заключаете договор?",
    content:
      "Да, перед началом работы заключаем договор, в котором фиксируем стоимость, сроки и условия сотрудничества.",
  },
  {
    value: "meeting",
    trigger: "Можно ли встретиться лично или провести онлайн-встречу?",
    content:
      "Да, мы можем провести онлайн-встречу или договориться о личной встрече в Актобе.",
  },
  {
    value: "payment-methods",
    trigger: "Какие способы оплаты вы принимаете?",
    content:
      "Принимаем оплату банковским переводом. Условия и порядок оплаты обсуждаем индивидуально перед началом работы.",
  },
]

export default function FrequentlyAskedQuestionsSideB() {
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
