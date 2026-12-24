import PageHead from '../components/common/PageHead.jsx';
import Moments from '../components/sections/Moments.jsx';

export default function Gallery() {
  return (
    <>
      <PageHead kicker="Moments at Lunelle" title="A Glimpse Into Our World" text="From delicious creations to beautiful spaces, discover the moments that make Cafe Lunelle special." />
      <Moments heading={false} />
    </>
  );
}
