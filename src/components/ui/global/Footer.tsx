function Footer() {
  return (
    <footer 
      className="text-white flex-shrink-0"
      style={{ backgroundColor: 'var(--primary)' }}
    >
      <div className="container-premium py-6">
        <p className="text-small leading-relaxed">
          Drivers and rental providers on Pull-Up must comply with all TLC and
          local regulations. Pull-Up does not dispatch rides, lease vehicles, or
          handle payments. All arrangements are direct between users.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
