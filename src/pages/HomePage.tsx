import {
  CtaBanner,
  FeaturedPartsSection,
  HeroSection,
  HomeBackdrop,
  ServicesSection,
  SolutionsSection,
  StepsSection,
} from '@/features/home'

export function HomePage() {
  return (
    <>
      <HomeBackdrop />
      <HeroSection />
      <ServicesSection />
      <SolutionsSection />
      <StepsSection />
      <FeaturedPartsSection />
      <CtaBanner />
    </>
  )
}
