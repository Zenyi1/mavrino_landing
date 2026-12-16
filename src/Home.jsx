import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Mark} from './art/Logo';
import {Contact} from './Contact';
import dunes from './assets/white-sands-dunes.jpg';
import desert from './assets/white-sands.jpg';

function Wordmark() {
  return (
    <Link href="#top" color="inherit" label="Mavrino home">
      <HStack gap={2} vAlign="center" className="wordmark">
        <Mark size={30} />
        <Text type="inherit" color="inherit" weight="semibold">Mavrino</Text>
      </HStack>
    </Link>
  );
}

export function Home() {
  return (
    <>
      <VStack as="header" id="top" className="band hero photo">
        <img className="photo-bg" src={dunes} alt="" />
        <HStack as="nav" className="wrap" hAlign="between" vAlign="center" gap={4}>
          <Wordmark />
          <Link href="#contact" color="inherit" className="navlink">Contact</Link>
        </HStack>
        <VStack gap={4} className="wrap hero-text">
          <Heading level={1} type="display-1" color="inherit" textWrap="balance">Safety is the product.</Heading>
          <Text type="large" color="inherit" textWrap="balance">Interpretable, single-task AI for critical infrastructure.</Text>
        </VStack>
      </VStack>

      <Contact />

      <VStack as="footer" className="finale photo">
        <img className="photo-bg" src={desert} alt="" />
        <Text as="p" type="inherit" color="inherit" className="giant" aria-hidden="true">
          Mavr<Text type="inherit" color="inherit" className="i">ı<Text type="inherit" className="tittle">{''}</Text></Text>no
        </Text>
        <HStack className="wrap baseline" hAlign="between" vAlign="center" gap={4} wrap="wrap">
          <Wordmark />
          <Text type="supporting" color="inherit">© 2026 Mavrino</Text>
        </HStack>
      </VStack>
    </>
  );
}
