/**
 * Gallery Page
 * Photo gallery of past trips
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

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(2)};
  margin-bottom: ${theme.spacing(6)};
  flex-wrap: wrap;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
`;

const FilterButton = styled(motion.button)<{ $active: boolean }>`
  padding: ${theme.spacing(1.5)} ${theme.spacing(3)};
  border: 2px solid ${({ $active }) => ($active ? theme.colors.primary.main : theme.colors.border.light)};
  background: ${({ $active }) => ($active ? theme.colors.primary.main : 'transparent')};
  color: ${({ $active }) => ($active ? theme.colors.text.inverse : theme.colors.text.primary)};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary.main};
    color: ${theme.colors.text.inverse};
    border-color: ${theme.colors.primary.main};
  }
`;

const GalleryGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing(3)};
  max-width: 1400px;
  margin: 0 auto;
`;

const GalleryItem = styled(motion.div)`
  position: relative;
  height: 300px;
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  cursor: pointer;
  box-shadow: ${theme.shadows.medium};

  &:hover img {
    transform: scale(1.1);
  }
`;

const GalleryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${theme.transitions.slow};
`;

const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.8) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: ${theme.spacing(3)};
  opacity: 0;
  transition: opacity ${theme.transitions.normal};

  ${GalleryItem}:hover & {
    opacity: 1;
  }
`;

const ImageTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(1)};
`;

const ImageDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: rgba(255, 255, 255, 0.9);
`;

const Lightbox = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing(4)};
`;

const LightboxImage = styled(motion.img)`
  max-width: 90%;
  max-height: 90vh;
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.large};
`;

const CloseButton = styled.button`
  position: absolute;
  top: ${theme.spacing(4)};
  right: ${theme.spacing(4)};
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: ${theme.colors.text.inverse};
  font-size: 2.4rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const categories = ['All', 'Mountains', 'Beaches', 'Heritage', 'Adventure', 'Nature'];

// Mock gallery data
const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    title: 'Manali Snow Adventures',
    description: 'Breathtaking mountain views',
    category: 'Mountains',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    title: 'Goa Beach Paradise',
    description: 'Sunset at the beach',
    category: 'Beaches',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
    title: 'Hampi Heritage Tour',
    description: 'Ancient temples and ruins',
    category: 'Heritage',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
    title: 'Rishikesh Rafting',
    description: 'White water adventure',
    category: 'Adventure',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    title: 'Kerala Backwaters',
    description: 'Peaceful houseboat journey',
    category: 'Nature',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=800',
    title: 'Ladakh Expedition',
    description: 'High altitude adventure',
    category: 'Mountains',
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
    title: 'Goa Nightlife',
    description: 'Vibrant beach parties',
    category: 'Beaches',
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
    title: 'Jaipur Pink City',
    description: 'Magnificent palaces',
    category: 'Heritage',
  },
  {
    id: 9,
    url: 'https://images.unsplash.com/photo-1580114812267-e871aad9b8fb?w=800',
    title: 'Coorg Coffee Trails',
    description: 'Lush green landscapes',
    category: 'Nature',
  },
];

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <PageContainer>
      <Header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Photo Gallery</Title>
        <Subtitle>Relive the memories from our amazing trips</Subtitle>
      </Header>

      <FilterButtons>
        {categories.map((category) => (
          <FilterButton
            key={category}
            $active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </FilterButton>
        ))}
      </FilterButtons>

      <AnimatePresence mode="wait">
        <GalleryGrid
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {filteredImages.map((image, index) => (
            <GalleryItem
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              onClick={() => setSelectedImage(image)}
              whileHover={{ y: -5 }}
            >
              <GalleryImage src={image.url} alt={image.title} loading="lazy" />
              <ImageOverlay>
                <ImageTitle>{image.title}</ImageTitle>
                <ImageDescription>{image.description}</ImageDescription>
              </ImageOverlay>
            </GalleryItem>
          ))}
        </GalleryGrid>
      </AnimatePresence>

      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <CloseButton onClick={() => setSelectedImage(null)}>×</CloseButton>
            <LightboxImage
              src={selectedImage.url}
              alt={selectedImage.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </Lightbox>
        )}
      </AnimatePresence>
    </PageContainer>
  );
};

export default GalleryPage;

