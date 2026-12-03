import logo from '../../assets/brand/lampung-logo.png';

export default function LampungLogo({
  className = 'h-9 w-9',
  alt = 'Logo Jelajah Lampung Weh'
}) {
  return (
    <img
      src={logo}
      className={`object-contain ${className}`}
      alt={alt}
      width="283"
      height="256"
      decoding="async"
    />
  );
}
