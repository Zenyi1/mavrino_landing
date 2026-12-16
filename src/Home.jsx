import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Mark} from './art/Logo';
import {Network} from './art/Network';
import {Skyline} from './art/Skyline';
import {Circles} from './art/Circles';

const POINTS = [
  ['Most AI is dual use.', 'The agents that could cure cancer could also design a pathogen.'],
  ['So it stops at the last mile.', 'Operators can’t deploy a model they can’t verify, so a multi-trillion-dollar part of the economy still runs without it.'],
  ['We watch it from the inside.', 'Each model is fine-tuned to one task. Probes read its internal state as it runs and block anything outside that task.'],
];

function Wordmark() {
  return (
    <Link href="#top" color="inherit" label="Mavrino home">
      <HStack gap={2} vAlign="center" className="wordmark">
        <Mark size={34} />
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
          <VStack gap={5}>
            <Heading level={1} type="display-1" color="inherit" textWrap="balance">Safe enough to run the grid.</Heading>
            <Text type="large" color="inherit" className="soft" textWrap="pretty">
              Mavrino turns interpretability and AI control research into models that power plants, grids, dams and pipelines can trust.
            </Text>
          </VStack>
          <Network />
        </Grid>
      </VStack>

      <VStack as="main" id="mission" className="band" gap={10}>
        <VStack gap={4} className="wrap">
          <Heading level={2} type="display-2" textWrap="balance">AI safety only moves as fast as it pays.</Heading>
          <Text type="large" color="secondary" className="measure" textWrap="pretty">
            It may be the most important problem humanity faces. The field moves forward when safety-first companies create as much value as the ones racing to AGI.
          </Text>
        </VStack>
        <VStack className="wrap scroller"><Skyline /></VStack>
        <Grid columns={{minWidth: 260, max: 3}} gap={8} className="wrap">
          {POINTS.map(([h, t]) => (
            <VStack key={h} gap={2} className="point">
              <Heading level={3}>{h}</Heading>
              <Text color="secondary">{t}</Text>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack as="footer" className="finale">
        <Circles />
        <VStack gap={4} className="wrap finale-text">
          <Heading level={2} type="display-1" color="inherit" justify="center" textWrap="balance">In critical infrastructure, safety is the product.</Heading>
          <Text type="large" color="inherit" className="soft measure" justify="center" textWrap="balance">
            The tools that keep a model from doing harm are the same ones that make it reliable enough to deploy where failure is not an option.
          </Text>
        </VStack>
        <Text as="p" type="inherit" color="inherit" className="giant" aria-hidden="true">Mavr<span className="i">ı<span className="tittle" /></span>no</Text>
        <HStack className="wrap baseline" hAlign="between" vAlign="center" gap={4} wrap="wrap">
          <Wordmark />
          <Text type="supporting" color="inherit" className="soft">© 2026 Mavrino</Text>
        </HStack>
      </VStack>
    </>
  );
}
