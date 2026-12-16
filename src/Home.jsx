import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Mark} from './art/Logo';
import {Network} from './art/Network';
import dusk from './assets/white-sands-dusk.jpg';

const POINTS = [
  ['Most AI is dual use.', 'A model that can cure cancer can design a pathogen.'],
  ['So it stops at the last mile.', 'No one deploys what they can’t verify.'],
  ['We watch it from the inside.', 'One task per model. Probes block the rest.'],
];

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
      <VStack as="header" id="top" className="band hero">
        <HStack as="nav" className="wrap" hAlign="between" vAlign="center" gap={4}>
          <Wordmark />
          <Link href="#mission" color="inherit" className="navlink">Mission</Link>
        </HStack>
        <Grid columns={{minWidth: 340, max: 2}} gap={8} align="center" className="wrap hero-grid">
          <VStack gap={4}>
            <Heading level={1} type="display-1" textWrap="balance">Safe enough to run the grid.</Heading>
            <Text type="large" color="secondary">AI for critical infrastructure, watched from the inside.</Text>
          </VStack>
          <Network />
        </Grid>
      </VStack>

      <VStack as="main" id="mission" className="band" gap={10}>
        <Heading level={2} type="display-2" className="wrap" textWrap="balance">AI safety moves as fast as it pays.</Heading>
        <Grid columns={{minWidth: 240, max: 3}} gap={8} className="wrap">
          {POINTS.map(([h, t]) => (
            <VStack key={h} gap={1} className="point">
              <Heading level={3}>{h}</Heading>
              <Text color="secondary">{t}</Text>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack as="footer" className="finale">
        <img className="finale-photo" src={dusk} alt="" />
        <Heading level={2} type="display-1" color="inherit" justify="center" textWrap="balance" className="wrap finale-title">
          Safety is the product.
        </Heading>
        <Text as="p" type="inherit" color="inherit" className="giant" aria-hidden="true">
          Mavr<Text type="inherit" color="inherit" className="i">ı<Text type="inherit" className="tittle">{''}</Text></Text>no
        </Text>
        <HStack className="wrap baseline" hAlign="between" vAlign="center" gap={4} wrap="wrap">
          <Wordmark />
          <Text type="supporting" color="inherit" className="soft">© 2026 Mavrino · Photo: Sierra Blanca from White Sands, New Mexico (NPS, public domain)</Text>
        </HStack>
      </VStack>
    </>
  );
}
