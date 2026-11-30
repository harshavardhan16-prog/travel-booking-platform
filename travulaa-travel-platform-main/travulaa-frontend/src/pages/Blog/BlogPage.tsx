/**
 * Blog/Articles Page
 * Travel tips, guides, and stories
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: ${theme.colors.background.default};
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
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
  max-width: 700px;
  margin: 0 auto;
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: ${theme.spacing(4)};
  max-width: 1400px;
  margin: 0 auto;
`;

const BlogCard = styled(motion.article)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  box-shadow: ${theme.shadows.medium};
  cursor: pointer;
  transition: all ${theme.transitions.normal};

  &:hover {
    box-shadow: ${theme.shadows.large};
    transform: translateY(-5px);
  }
`;

const BlogImage = styled.div<{ $image: string }>`
  width: 100%;
  height: 250px;
  background-image: url(${({ $image }) => $image});
  background-size: cover;
  background-position: center;
  position: relative;
`;

const BlogCategory = styled.div`
  position: absolute;
  top: ${theme.spacing(2)};
  left: ${theme.spacing(2)};
  background: ${theme.colors.primary.main};
  color: ${theme.colors.text.inverse};
  padding: ${theme.spacing(0.75)} ${theme.spacing(2)};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.small};
  font-weight: ${theme.typography.fontWeight.semibold};
`;

const BlogContent = styled.div`
  padding: ${theme.spacing(3)};
`;

const BlogTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
  line-height: ${theme.typography.lineHeight.tight};
`;

const BlogExcerpt = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing(2)};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const BlogMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: ${theme.spacing(2)};
  border-top: 1px solid ${theme.colors.border.light};
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.secondary};
`;

const ReadMore = styled(motion.span)`
  color: ${theme.colors.primary.main};
  font-weight: ${theme.typography.fontWeight.semibold};
  display: flex;
  align-items: center;
  gap: ${theme.spacing(0.5)};
`;

const blogPosts = [
  {
    id: 1,
    title: '10 Must-Visit Destinations in India for 2024',
    excerpt: 'Discover the most breathtaking places to visit in India this year. From mountains to beaches, we\'ve got you covered.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
    category: 'Travel Guide',
    author: 'Priya Sharma',
    date: '2024-11-15',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Budget Travel Tips: How to Travel More for Less',
    excerpt: 'Learn how to make your travel budget go further with these expert tips and tricks for affordable adventures.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    category: 'Tips & Tricks',
    author: 'Rahul Kumar',
    date: '2024-11-12',
    readTime: '7 min read',
  },
  {
    id: 3,
    title: 'Solo Female Travel in India: A Complete Guide',
    excerpt: 'Everything you need to know about safe and enjoyable solo travel as a woman in India.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    category: 'Solo Travel',
    author: 'Anjali Patel',
    date: '2024-11-10',
    readTime: '10 min read',
  },
  {
    id: 4,
    title: 'Best Street Food Destinations in India',
    excerpt: 'From Mumbai to Delhi, explore India\'s vibrant street food culture and must-try dishes.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
    category: 'Food & Culture',
    author: 'Vikram Singh',
    date: '2024-11-08',
    readTime: '6 min read',
  },
  {
    id: 5,
    title: 'Trekking in the Himalayas: Beginner\'s Guide',
    excerpt: 'Everything you need to know before embarking on your first Himalayan trek adventure.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    category: 'Adventure',
    author: 'Arjun Mehta',
    date: '2024-11-05',
    readTime: '8 min read',
  },
  {
    id: 6,
    title: 'Monsoon Magic: Best Places to Visit During Rains',
    excerpt: 'Discover the most beautiful destinations in India that come alive during the monsoon season.',
    image: 'https://images.unsplash.com/photo-1433838552652-f9a46b332c40?w=800',
    category: 'Seasonal',
    author: 'Neha Reddy',
    date: '2024-11-01',
    readTime: '5 min read',
  },
];

const BlogPage = () => {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <Header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Travel Blog & Stories</Title>
        <Subtitle>Tips, guides, and inspiration for your next adventure</Subtitle>
      </Header>

      <BlogGrid>
        {blogPosts.map((post, index) => (
          <BlogCard
            key={post.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            onClick={() => navigate(`/blog/${post.id}`)}
          >
            <BlogImage $image={post.image}>
              <BlogCategory>{post.category}</BlogCategory>
            </BlogImage>
            <BlogContent>
              <BlogTitle>{post.title}</BlogTitle>
              <BlogExcerpt>{post.excerpt}</BlogExcerpt>
              <BlogMeta>
                <div>
                  <div>{post.author}</div>
                  <div>{new Date(post.date).toLocaleDateString()} · {post.readTime}</div>
                </div>
                <ReadMore whileHover={{ x: 5 }}>
                  Read More →
                </ReadMore>
              </BlogMeta>
            </BlogContent>
          </BlogCard>
        ))}
      </BlogGrid>
    </PageContainer>
  );
};

export default BlogPage;

