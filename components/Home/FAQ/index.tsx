'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQsFour() {
    const faqItems = 
   [
  {
    "id": 1,
    "question": "What core services does JK's Right Source International provide?",
    "answer": "We offer specialized global solutions in Human Resources and manpower, including Project Recruitment, Permanent Recruitment, and Executive Search. Additionally, we provide comprehensive business consulting in areas such as finance, marketing, operations, and growth strategy."
  },
  {
    "id": 2,
    "question": "What is the 'Full Cycle Recruiting' process followed by the company?",
    "answer": "We follow a rigorous 6-stage recruitment methodology: 1) Preparing (defining job requirements), 2) Sourcing (leveraging talent pools), 3) Screening (preliminary interviews), 4) Selecting (skills assessments), 5) Hiring (contract negotiation), and 6) Onboarding (orientation and integration)."
  },
  {
    "id": 3,
    "question": "Why should a business choose JK's Right Source over other agencies?",
    "answer": "Clients choose us for eight primary reasons: our deep expertise in recruitment, tailored solutions for unique staffing needs, an extensive network of candidates, an efficient screening process, cost-effective solutions, quick turnaround times, excellent customer service, and a proven track record of success."
  },
  {
    "id": 4,
    "question": "Does the company handle international recruitment?",
    "answer": "Yes, we specialize in Global Management Services. Whether you are looking for local talent or seeking to expand your reach internationally, we have the expertise to help you navigate the global manpower landscape and find the right people for the job."
  },
  {
    "id": 5,
    "question": "What types of companies and industries do you work with?",
    "answer": "We work with a diverse range of industries and sectors. Our client roster includes everything from small startups to large corporations and Fortune 500 companies."
  },
  {
    "id": 6,
    "question": "How does the company assist with project planning?",
    "answer": "We help businesses execute projects with precision by creating roadmaps that outline objectives, timelines, and milestones. Our services include resource allocation, risk management, and maintaining high-quality standards throughout the project lifecycle."
  },
  {
    "id": 7,
    "question": "What documents are required from a client to initiate the hiring process?",
    "answer": "To begin recruitment, clients must provide specific hiring details (job roles, salary, benefits), a signed Agency Agreement, a Demand Letter, a Power of Attorney (POA), and a formal Employment Contract issued on the employer's letterhead."
  },
  {
    "id": 8,
    "question": "What are the core values of JK's Right Source?",
    "answer": "Our business is built on five core values: Integrity (doing the right thing), Innovation (seeking creative solutions), Collaboration (working closely with clients), Excellence (pursuing high standards), and Customer Focus (tailoring services to specific requirements)."
  },
]

    return (
        <section id='faq' className="py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                     <p className='text-primary text-lg font-bold uppercase text-center'>
            faq
          </p>
                    <h2 className="text-balance font-bold text-5xl lg:text-6xl leading-[1.1]">Frequently Asked Questions</h2>
                    <p className="text-lg font-normal text-black mt-6">Discover quick and comprehensive answers to common questions about our platform, services, and features.</p>
                </div>

                <div className="mx-auto mt-12 max-w-4xl">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-muted dark:bg-muted/50 w-full rounded-2xl p-1">
                        {faqItems.map((item) => (
                            <div
                                className="group"
                                key={item.id}>
                                <AccordionItem
                                    value={item.id.toString()}
                                    className="data-[state=open]:bg-card dark:data-[state=open]:bg-muted peer rounded-xl border-none px-7 py-1 data-[state=open]:border-none data-[state=open]:shadow-sm">
                                    <AccordionTrigger className="cursor-pointer text-lg hover:no-underline">{item.question}</AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-lg">{item.answer}</p>
                                    </AccordionContent>
                                </AccordionItem>
                                <hr className="mx-7 border-dashed group-last:hidden peer-data-[state=open]:opacity-0" />
                            </div>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6 px-8">
                        Can&apos;t find what you&apos;re looking for? Contact our{' '}
                        <Link
                            href="#"
                            className="text-primary font-medium hover:underline">
                            customer support team
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}