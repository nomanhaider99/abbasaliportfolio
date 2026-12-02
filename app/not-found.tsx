import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center gap-8 pt-24">
      <p className="label">(404)</p>
      <h1 className="display text-mega">Lost?</h1>
      <Button href="/">Back home →</Button>
    </section>
  );
}
