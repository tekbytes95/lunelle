import logo from '../../assets/images/logo.png';

/** The Cafe Lunelle logo (leaf crescent + wordmark). */
export default function Logo({ className }) {
  return <img className={`logo ${className || ''}`} src={logo} alt="Cafe Lunelle" />;
}
