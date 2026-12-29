import type { Metadata } from 'next';
import HomePage from './home';

export const metadata: Metadata = {
  title: 'Andrianaivo Noé — Full-Stack Developer | andry.ink()',
  description:
    'Portfolio and engineering wiki of Andrianaivo Noé, JavaScript Full-Stack Developer specializing in Next.js, NestJS, Node.js, and PostgreSQL.',
};

export default function Index() {
  return <HomePage />;
}
