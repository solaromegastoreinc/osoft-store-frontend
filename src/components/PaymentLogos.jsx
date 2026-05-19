// Inline SVG payment logo components — no external image dependencies

export function VisaLogo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Visa"
    >
      <rect width="80" height="50" rx="5" fill="#1A1F71" />
      <text
        x="40"
        y="37"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        fontSize="30"
        fontWeight="900"
        fontStyle="italic"
        fill="#FFFFFF"
        letterSpacing="-1"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo({ className = '' }) {
  // Two circles r=14, c1=(30,25), c2=(50,25), d=20
  // Intersection points: (40, 15.2) and (40, 34.8)
  // Lens path: arc of right circle CCW + arc of left circle CW
  return (
    <svg
      viewBox="0 0 80 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Mastercard"
    >
      <rect width="80" height="50" rx="5" fill="#1D2231" />
      <circle cx="30" cy="25" r="14" fill="#EB001B" />
      <circle cx="50" cy="25" r="14" fill="#F79E1B" />
      <path
        d="M40,15.2 A14,14 0 0,0 40,34.8 A14,14 0 0,1 40,15.2Z"
        fill="#FF5F00"
      />
    </svg>
  );
}

export function AmexLogo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="American Express"
    >
      <rect width="80" height="50" rx="5" fill="#007BC1" />
      <text
        x="40"
        y="34"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        fontSize="19"
        fontWeight="900"
        fill="#FFFFFF"
        letterSpacing="0.5"
      >
        AMEX
      </text>
    </svg>
  );
}

export function StripeLogo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Stripe"
    >
      <rect width="80" height="50" rx="5" fill="#635BFF" />
      <text
        x="40"
        y="34"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="20"
        fontWeight="700"
        fill="#FFFFFF"
        letterSpacing="1"
      >
        stripe
      </text>
    </svg>
  );
}

const LOGOS = [
  { Component: VisaLogo, label: 'Visa' },
  { Component: MastercardLogo, label: 'Mastercard' },
  { Component: AmexLogo, label: 'American Express' },
  { Component: StripeLogo, label: 'Stripe' },
];

export function PaymentLogosRow({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {LOGOS.map(({ Component, label }) => (
        <Component key={label} className="h-8 w-auto rounded" />
      ))}
    </div>
  );
}

export default PaymentLogosRow;
