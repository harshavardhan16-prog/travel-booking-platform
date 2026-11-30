/**
 * Custom Trip Booking Page
 * 3-step form for customized trip requests
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const ContentWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.fontSize.large};
  color: rgba(255, 255, 255, 0.9);
`;

const FormCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(6)};
  box-shadow: ${theme.shadows.large};
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(2)};
  margin-bottom: ${theme.spacing(6)};
`;

const Step = styled.div<{ $active: boolean; $completed: boolean }>`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${({ $active, $completed }) =>
    $completed ? theme.colors.secondary.main : $active ? theme.colors.primary.main : theme.colors.border.light};
  color: ${({ $active, $completed }) =>
    $active || $completed ? theme.colors.text.inverse : theme.colors.text.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  transition: all ${theme.transitions.normal};
`;

const FormGroup = styled.div`
  margin-bottom: ${theme.spacing(3)};
`;

const Label = styled.label`
  display: block;
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(1)};
`;

const Input = styled.input`
  width: 100%;
  padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  transition: border ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary.main};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  cursor: pointer;
  transition: border ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary.main};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: border ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary.main};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing(2)};
  justify-content: space-between;
  margin-top: ${theme.spacing(4)};
`;

const Button = styled(motion.button)<{ $variant?: 'primary' | 'secondary' }>`
  flex: 1;
  padding: ${theme.spacing(2)} ${theme.spacing(4)};
  background: ${({ $variant }) =>
    $variant === 'secondary' ? theme.colors.neutral[300] : theme.colors.primary.main};
  color: ${({ $variant }) =>
    $variant === 'secondary' ? theme.colors.text.primary : theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};

  &:hover {
    background: ${({ $variant }) =>
      $variant === 'secondary' ? theme.colors.neutral[400] : theme.colors.primary.dark};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Summary = styled.div`
  background: ${theme.colors.background.default};
  border-radius: ${theme.borderRadius.medium};
  padding: ${theme.spacing(3)};
  margin-bottom: ${theme.spacing(3)};
`;

const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${theme.spacing(1.5)} 0;
  border-bottom: 1px solid ${theme.colors.border.light};

  &:last-child {
    border-bottom: none;
  }
`;

const SummaryLabel = styled.span`
  color: ${theme.colors.text.secondary};
`;

const SummaryValue = styled.span`
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
`;

const CustomTripPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    destination: '',
    tripType: '',
    duration: '',
    // Step 2
    departureDate: '',
    returnDate: '',
    numberOfPeople: '1',
    // Step 3
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    if (currentStep === 1 && (!formData.destination || !formData.tripType || !formData.duration)) {
      toast.error('Please fill all fields');
      return;
    }
    if (currentStep === 2 && (!formData.departureDate || !formData.returnDate || !formData.numberOfPeople)) {
      toast.error('Please fill all fields');
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill all required fields');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      toast.success('🎉 Custom trip request submitted! We\'ll contact you within 24 hours.');
      // Reset form
      setFormData({
        destination: '',
        tripType: '',
        duration: '',
        departureDate: '',
        returnDate: '',
        numberOfPeople: '1',
        name: '',
        email: '',
        phone: '',
        specialRequests: '',
      });
      setCurrentStep(1);
    }, 1000);
  };

  return (
    <PageContainer>
      <ContentWrapper>
        <Header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Title>Plan Your Custom Trip</Title>
          <Subtitle>Tell us your dream destination and we'll make it happen!</Subtitle>
        </Header>

        <FormCard
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <StepIndicator>
            <Step $active={currentStep === 1} $completed={currentStep > 1}>
              1
            </Step>
            <Step $active={currentStep === 2} $completed={currentStep > 2}>
              2
            </Step>
            <Step $active={currentStep === 3} $completed={false}>
              3
            </Step>
          </StepIndicator>

          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <h2 style={{ marginBottom: theme.spacing(3), fontSize: '2.4rem' }}>
                  Step 1: Choose Destination
                </h2>

                <FormGroup>
                  <Label htmlFor="destination">Where do you want to go? *</Label>
                  <Input
                    id="destination"
                    name="destination"
                    type="text"
                    placeholder="e.g., Manali, Goa, Kerala"
                    value={formData.destination}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="tripType">Trip Type *</Label>
                  <Select
                    id="tripType"
                    name="tripType"
                    value={formData.tripType}
                    onChange={handleChange}
                  >
                    <option value="">Select trip type</option>
                    <option value="solo">Solo Travel</option>
                    <option value="couple">Couple</option>
                    <option value="family">Family</option>
                    <option value="friends">Friends Group</option>
                    <option value="corporate">Corporate</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="duration">Duration *</Label>
                  <Select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                  >
                    <option value="">Select duration</option>
                    <option value="1-2">1-2 Days</option>
                    <option value="3-4">3-4 Days</option>
                    <option value="5-7">5-7 Days</option>
                    <option value="7+">More than 7 Days</option>
                  </Select>
                </FormGroup>

                <ButtonGroup>
                  <Button onClick={handleNext} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    Next Step →
                  </Button>
                </ButtonGroup>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <h2 style={{ marginBottom: theme.spacing(3), fontSize: '2.4rem' }}>
                  Step 2: Select Dates
                </h2>

                <FormGroup>
                  <Label htmlFor="departureDate">Departure Date *</Label>
                  <Input
                    id="departureDate"
                    name="departureDate"
                    type="date"
                    value={formData.departureDate}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="returnDate">Return Date *</Label>
                  <Input
                    id="returnDate"
                    name="returnDate"
                    type="date"
                    value={formData.returnDate}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="numberOfPeople">Number of People *</Label>
                  <Select
                    id="numberOfPeople"
                    name="numberOfPeople"
                    value={formData.numberOfPeople}
                    onChange={handleChange}
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Person' : 'People'}
                      </option>
                    ))}
                  </Select>
                </FormGroup>

                <ButtonGroup>
                  <Button $variant="secondary" onClick={handleBack} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    ← Back
                  </Button>
                  <Button onClick={handleNext} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    Next Step →
                  </Button>
                </ButtonGroup>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <h2 style={{ marginBottom: theme.spacing(3), fontSize: '2.4rem' }}>
                  Step 3: Contact Details
                </h2>

                <Summary>
                  <SummaryItem>
                    <SummaryLabel>Destination:</SummaryLabel>
                    <SummaryValue>{formData.destination}</SummaryValue>
                  </SummaryItem>
                  <SummaryItem>
                    <SummaryLabel>Trip Type:</SummaryLabel>
                    <SummaryValue>{formData.tripType}</SummaryValue>
                  </SummaryItem>
                  <SummaryItem>
                    <SummaryLabel>Duration:</SummaryLabel>
                    <SummaryValue>{formData.duration} days</SummaryValue>
                  </SummaryItem>
                  <SummaryItem>
                    <SummaryLabel>Dates:</SummaryLabel>
                    <SummaryValue>
                      {formData.departureDate} to {formData.returnDate}
                    </SummaryValue>
                  </SummaryItem>
                  <SummaryItem>
                    <SummaryLabel>People:</SummaryLabel>
                    <SummaryValue>{formData.numberOfPeople}</SummaryValue>
                  </SummaryItem>
                </Summary>

                <FormGroup>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                  <TextArea
                    id="specialRequests"
                    name="specialRequests"
                    placeholder="Any special requirements or preferences?"
                    value={formData.specialRequests}
                    onChange={handleChange}
                  />
                </FormGroup>

                <ButtonGroup>
                  <Button $variant="secondary" onClick={handleBack} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    ← Back
                  </Button>
                  <Button onClick={handleSubmit} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    Submit Request 🚀
                  </Button>
                </ButtonGroup>
              </motion.div>
            )}
          </AnimatePresence>
        </FormCard>
      </ContentWrapper>
    </PageContainer>
  );
};

export default CustomTripPage;

