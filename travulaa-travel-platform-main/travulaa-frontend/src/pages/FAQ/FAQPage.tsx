/**
 * FAQ Page
 * Frequently Asked Questions with accordion
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: ${theme.colors.background.default};
`;

const ContentWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.fontSize.large};
  color: ${theme.colors.text.secondary};
`;

const FAQList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(2)};
`;

const FAQItem = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  box-shadow: ${theme.shadows.small};
`;

const Question = styled.button<{ $isOpen: boolean }>`
  width: 100%;
  padding: ${theme.spacing(3)};
  background: ${({ $isOpen }) => ($isOpen ? theme.colors.primary.main : 'transparent')};
  color: ${({ $isOpen }) => ($isOpen ? theme.colors.text.inverse : theme.colors.text.primary)};
  border: none;
  text-align: left;
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${({ $isOpen }) => ($isOpen ? theme.colors.primary.dark : theme.colors.background.default)};
  }
`;

const QuestionIcon = styled(motion.span)`
  font-size: 2.4rem;
  font-weight: bold;
`;

const Answer = styled(motion.div)`
  padding: ${theme.spacing(3)};
  background: ${theme.colors.background.default};
  font-size: ${theme.typography.fontSize.normal};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
`;

const CategoryTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: ${theme.spacing(6)} 0 ${theme.spacing(3)};

  &:first-child {
    margin-top: 0;
  }
`;

const faqs = [
  {
    category: 'Booking & Payments',
    questions: [
      {
        id: 1,
        question: 'How do I book a trip with Travulaa?',
        answer: 'Booking a trip is easy! Browse our available trips, select your preferred destination and dates, fill in your details, and complete the payment. You\'ll receive a confirmation email with all trip details within 24 hours.',
      },
      {
        id: 2,
        question: 'What payment methods do you accept?',
        answer: 'We accept credit/debit cards (Visa, Mastercard, Amex), UPI, net banking, and digital wallets. All payments are processed through secure payment gateways with SSL encryption.',
      },
      {
        id: 3,
        question: 'Can I book a trip for someone else?',
        answer: 'Yes! You can book a trip as a gift for friends or family. Just provide their details during booking and let us know in the special requests section that it\'s a gift booking.',
      },
    ],
  },
  {
    category: 'Cancellation & Refunds',
    questions: [
      {
        id: 4,
        question: 'What is your cancellation policy?',
        answer: 'Cancellations made 30+ days before departure receive 90% refund, 15-30 days receive 50% refund, and less than 15 days are non-refundable. Some trips may have different policies mentioned in their details.',
      },
      {
        id: 5,
        question: 'How long does it take to process refunds?',
        answer: 'Refunds are processed within 7-10 business days after cancellation approval. The amount will be credited to your original payment method.',
      },
    ],
  },
  {
    category: 'Trip Details',
    questions: [
      {
        id: 6,
        question: 'What is included in the trip package?',
        answer: 'Most packages include accommodation, transportation, guided tours, some meals, and activities as mentioned in the itinerary. Exact inclusions vary by trip - please check individual trip details.',
      },
      {
        id: 7,
        question: 'Are meals included in the trip?',
        answer: 'It depends on the package. Most trips include breakfast and dinner, while lunch is usually on your own to allow flexibility. Specific meal plans are mentioned in each trip\'s details.',
      },
      {
        id: 8,
        question: 'Can I customize my trip?',
        answer: 'Yes! We offer customized trip planning. Visit our "Custom Trip" page, fill in your preferences, and our team will create a personalized itinerary just for you.',
      },
    ],
  },
  {
    category: 'Safety & Insurance',
    questions: [
      {
        id: 9,
        question: 'Is travel insurance included?',
        answer: 'Basic travel insurance is included in all our packages. However, we recommend purchasing comprehensive travel insurance for additional coverage.',
      },
      {
        id: 10,
        question: 'What safety measures do you take?',
        answer: 'We prioritize safety with experienced guides, verified accommodations, regular vehicle maintenance, and 24/7 emergency support. All trips follow local safety regulations and guidelines.',
      },
    ],
  },
];

const FAQPage = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <PageContainer>
      <ContentWrapper>
        <Header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Title>Frequently Asked Questions</Title>
          <Subtitle>Find answers to common questions about our trips</Subtitle>
        </Header>

        {faqs.map((category, catIndex) => (
          <div key={catIndex}>
            <CategoryTitle>{category.category}</CategoryTitle>
            <FAQList>
              {category.questions.map((faq, index) => (
                <FAQItem
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Question $isOpen={openId === faq.id} onClick={() => toggleFAQ(faq.id)}>
                    {faq.question}
                    <QuestionIcon
                      animate={{ rotate: openId === faq.id ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      +
                    </QuestionIcon>
                  </Question>
                  <AnimatePresence>
                    {openId === faq.id && (
                      <Answer
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {faq.answer}
                      </Answer>
                    )}
                  </AnimatePresence>
                </FAQItem>
              ))}
            </FAQList>
          </div>
        ))}
      </ContentWrapper>
    </PageContainer>
  );
};

export default FAQPage;

