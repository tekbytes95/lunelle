import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <section className="notfound page-head">
      <h1>Page not found</h1>
      <p className="page-head-text">This page has wandered off. Let's get you back.</p>
      <Button href="#home">Back to home</Button>
    </section>
  );
}
