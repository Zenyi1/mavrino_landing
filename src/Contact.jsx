import {useState} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Button} from '@astryxdesign/core/Button';

const EMPTY = {name: '', email: '', org: '', message: '', website: ''};

export function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const set = k => v => setForm(f => ({...f, [k]: v}));

  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setForm(EMPTY);
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <VStack as="section" id="contact" className="band contact">
      <Grid columns={{minWidth: 320, max: 2}} gap={10} className="wrap">
        <VStack gap={3}>
          <Heading level={2} type="display-2" color="inherit" textWrap="balance">Deploy models that can’t afford to fail.</Heading>
          <Text type="large" color="inherit">Reach out.</Text>
        </VStack>
        {state === 'sent' ? (
          <VStack role="status" gap={2} vAlign="center">
            <Heading level={3} color="inherit">Thank you.</Heading>
            <Text color="inherit">We’ll be in touch soon.</Text>
          </VStack>
        ) : (
          <VStack as="form" gap={4} onSubmit={submit}>
            <Grid columns={{minWidth: 200, max: 2}} gap={4}>
              <TextInput label="Name" value={form.name} onChange={set('name')} autoComplete="name" size="lg" isRequired />
              <TextInput label="Email" type="email" value={form.email} onChange={set('email')} autoComplete="email" size="lg" isRequired />
            </Grid>
            <TextInput label="Organization" value={form.org} onChange={set('org')} autoComplete="organization" size="lg" />
            <TextArea label="Message" value={form.message} onChange={set('message')} rows={5} size="lg" isRequired />
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website"
              value={form.website} onChange={e => set('website')(e.target.value)} />
            <Button type="submit" label="Send" variant="primary" size="lg" isLoading={state === 'sending'} />
            {state === 'error' && <Text role="alert" color="inherit">Couldn’t send just now. Please try again.</Text>}
          </VStack>
        )}
      </Grid>
    </VStack>
  );
}
