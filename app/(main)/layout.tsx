import BottomNav from '../components/layout/BottomNav';
import MobileContainer from '../components/layout/MobileContainer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MobileContainer withBottomNav={true}>
        {children}
      </MobileContainer>
      <BottomNav />
    </>
  );
}
