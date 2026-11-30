/**
 * Newsletter Subscription Section
 * Email signup for updates and offers
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { theme } from '../../styles/theme';

const SectionContainer = styled.section`
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
`;

const Icon = styled(motion.div)`
  font-size: 8rem;
  margin-bottom: ${theme.spacing(3)};
  filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3));
`;

const Title = styled(motion.h2)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4rem;
  }
`;

const Description = styled(motion.p)`
  font-size: ${theme.typography.fontSize.large};
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: ${theme.spacing(4)};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const Form = styled(motion.form)`
  display: flex;
  gap: ${theme.spacing(2)};
  max-width: 600px;
  margin: 0 auto;
  flex-direction: column;

  @media (min-width: ${theme.breakpoints.tablet}) {
    flex-direction: row;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: ${theme.spacing(2)} ${theme.spacing(3)};
  border: none;
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.normal};
  outline: none;
  box-shadow: ${theme.shadows.medium};

  &::placeholder {
    color: ${theme.colors.text.disabled};
  }

  &:focus {
    box-shadow: ${theme.shadows.large};
  }
`;

const SubmitButton = styled(motion.button)`
  padding: ${theme.spacing(2)} ${theme.spacing(4)};
  background: ${theme.colors.secondary.main};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  white-space: nowrap;
  box-shadow: ${theme.shadows.medium};
  transition: all ${theme.transitions.normal};

  &:hover {
    background: ${theme.colors.secondary.dark};
    box-shadow: ${theme.shadows.large};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Benefits = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(4)};
  margin-top: ${theme.spacing(4)};
  flex-wrap: wrap;
`;

const Benefit = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1)};
  color: rgba(255, 255, 255, 0.9);
  font-size: ${theme.typography.fontSize.normal};
`;

const BackgroundShape = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  filter: blur(80px);
`;

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('🎉 Successfully subscribed! Check your inbox for exclusive deals.');
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  return (
    <SectionContainer>
      <BackgroundShape
        style={{ width: '400px', height: '400px', top: '-200px', left: '-100px' }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <BackgroundShape
        style={{ width: '300px', height: '300px', bottom: '-150px', right: '-50px' }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      <ContentWrapper>
        <Icon
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          animate={{
            y: [0, -10, 0],
          }}
          // @ts-ignore
          transition={{
            y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          📧
        </Icon>

        <Title
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Get Exclusive Travel Deals
        </Title>

        <Description
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Subscribe to our newsletter and receive the best travel offers, tips, and inspiration directly in your inbox!
        </Description>

        <Form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <SubmitButton
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? 'Subscribing...' : 'Subscribe Now'}
          </SubmitButton>
        </Form>

        <Benefits
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Benefit>
            <span>✓</span>
            <span>Exclusive Deals</span>
          </Benefit>
          <Benefit>
            <span>✓</span>
            <span>Travel Tips</span>
          </Benefit>
          <Benefit>
            <span>✓</span>
            <span>Early Access</span>
          </Benefit>
          <Benefit>
            <span>✓</span>
            <span>No Spam</span>
          </Benefit>
        </Benefits>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default NewsletterSection;

