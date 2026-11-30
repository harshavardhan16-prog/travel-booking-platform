/**
 * Footer Component
 * Enhanced footer with links, social media, and contact info
 */
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../../styles/theme';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: ${theme.colors.text.inverse};
  padding: ${theme.spacing(8)} ${theme.spacing(3)} ${theme.spacing(3)};
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing(6)};
  margin-bottom: ${theme.spacing(6)};
`;

const FooterSection = styled.div``;

const SectionTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing(3)};
  color: ${theme.colors.text.inverse};
`;

const FooterLink = styled(Link)`
  display: block;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: ${theme.typography.fontSize.normal};
  margin-bottom: ${theme.spacing(1.5)};
  transition: all ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.text.inverse};
    padding-left: ${theme.spacing(1)};
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(1.5)};
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1)};
  color: rgba(255, 255, 255, 0.8);
  font-size: ${theme.typography.fontSize.normal};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${theme.spacing(2)};
  margin-top: ${theme.spacing(2)};
`;

const SocialLink = styled(motion.a)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  text-decoration: none;
  font-size: 2rem;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary.main};
    transform: translateY(-3px);
  }
`;

const Divider = styled.div`
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: ${theme.spacing(4)} 0;
`;

const BottomBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${theme.spacing(2)};
  font-size: ${theme.typography.fontSize.small};
  color: rgba(255, 255, 255, 0.6);
`;

const Copyright = styled.p`
  margin: 0;
`;

const BottomLinks = styled.div`
  display: flex;
  gap: ${theme.spacing(3)};
  flex-wrap: wrap;
`;

const BottomLink = styled(Link)`
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.text.inverse};
  }
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: ${theme.typography.fontSize.normal};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing(2)};
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <SectionTitle>Travulaa 🌍</SectionTitle>
            <Description>
              Your trusted travel companion for weekend getaways and customized adventures across India and beyond.
            </Description>
            <SocialLinks>
              <SocialLink
                href="https://facebook.com/travulaa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                📘
              </SocialLink>
              <SocialLink
                href="https://instagram.com/travulaa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                📷
              </SocialLink>
              <SocialLink
                href="https://twitter.com/travulaa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                🐦
              </SocialLink>
              <SocialLink
                href="https://youtube.com/@travulaa"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                📹
              </SocialLink>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Quick Links</SectionTitle>
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/trips">All Trips</FooterLink>
            <FooterLink to="/destinations">Destinations</FooterLink>
            <FooterLink to="/custom-trip">Custom Trip</FooterLink>
            <FooterLink to="/gallery">Gallery</FooterLink>
            <FooterLink to="/blog">Blog</FooterLink>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Information</SectionTitle>
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/contact">Contact Us</FooterLink>
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/terms">Terms & Conditions</FooterLink>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Contact Us</SectionTitle>
            <ContactInfo>
              <ContactItem>
                📍 123 Travel Street, Mumbai, Maharashtra 400001
              </ContactItem>
              <ContactItem>
                📧 hello@travulaa.com
              </ContactItem>
              <ContactItem>
                📞 +91 80730 32548
              </ContactItem>
              <ContactItem>
                ⏰ Mon-Sat: 9:00 AM - 7:00 PM
              </ContactItem>
            </ContactInfo>
          </FooterSection>
        </FooterGrid>

        <Divider />

        <BottomBar>
          <Copyright>
            © {new Date().getFullYear()} Travulaa. All rights reserved. Made with ❤️ for travelers.
          </Copyright>
          <BottomLinks>
            <BottomLink to="/terms">Terms</BottomLink>
            <BottomLink to="/privacy">Privacy</BottomLink>
            <BottomLink to="/faq">FAQ</BottomLink>
            <BottomLink to="/contact">Support</BottomLink>
          </BottomLinks>
        </BottomBar>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
