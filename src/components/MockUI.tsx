import type { MockKind } from "@/data/profile";

/** Small fake app window that hints at what each project does. */
export default function MockUI({ kind }: { kind: MockKind }) {
  if (kind === "orders") {
    // Purchase orders table
    return (
      <div className="mock">
        <div className="mock__bar">
          <i />
          <i />
          <i />
          <span>admin.fawri.in</span>
        </div>
        <div className="mock__body">
          <div className="mock__row mock__row--head">
            <span>PO #</span>
            <span>Items</span>
            <span>Status</span>
          </div>
          {["PO-1042", "PO-1041", "PO-1040", "PO-1039", "PO-1038"].map((po, i) => (
            <div className="mock__row" key={po}>
              <span>{po}</span>
              <span className="mock__line" style={{ width: `${70 - i * 9}%` }} />
              <span className={`mock__pill ${i % 3 === 0 ? "is-warn" : "is-ok"}`}>{i % 3 === 0 ? "Pending" : "Approved"}</span>
            </div>
          ))}
          <div className="mock__upload">⬆ Drop documents here</div>
        </div>
      </div>
    );
  }

  if (kind === "dispatch") {
    // Trip tracking
    return (
      <div className="mock">
        <div className="mock__bar">
          <i />
          <i />
          <i />
          <span>dispatch · live trips</span>
        </div>
        <div className="mock__body mock__body--map">
          <svg viewBox="0 0 300 160" className="mock__map" aria-hidden="true">
            <path d="M20 130 C 70 120, 80 60, 140 70 S 230 30, 280 40" className="mock__route" />
            <circle cx="20" cy="130" r="6" className="mock__node" />
            <circle cx="140" cy="70" r="6" className="mock__node" />
            <circle cx="280" cy="40" r="6" className="mock__node mock__node--end" />
            <circle r="5" className="mock__truck">
              <animateMotion dur="5s" repeatCount="indefinite" path="M20 130 C 70 120, 80 60, 140 70 S 230 30, 280 40" />
            </circle>
          </svg>
          {["Trip #208 · Driver A", "Trip #207 · Driver K", "Trip #206 · Driver R"].map((t, i) => (
            <div className="mock__row" key={t}>
              <span>{t}</span>
              <span className={`mock__pill ${i === 0 ? "is-warn" : "is-ok"}`}>{i === 0 ? "En route" : "Delivered"}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "yacht") {
    // Boat booking
    return (
      <div className="mock">
        <div className="mock__bar">
          <i />
          <i />
          <i />
          <span>seaseekrs · book a yacht</span>
        </div>
        <div className="mock__body mock__body--map">
          <svg viewBox="0 0 300 120" className="mock__sea" aria-hidden="true">
            <circle cx="236" cy="36" r="18" className="mock__sun" />
            <g className="mock__boat">
              <path d="M96 74 L196 74 L182 90 L110 90 Z" />
              <path d="M120 74 L128 58 L170 58 L178 74 Z" className="mock__cabin" />
              <rect x="134" y="62" width="10" height="6" rx="1" className="mock__window" />
              <rect x="150" y="62" width="10" height="6" rx="1" className="mock__window" />
            </g>
            <path className="mock__wave" d="M0 92 Q 25 84 50 92 T 100 92 T 150 92 T 200 92 T 250 92 T 300 92 T 350 92 T 400 92 V 120 H 0 Z" />
            <path
              className="mock__wave mock__wave--back"
              d="M0 100 Q 25 94 50 100 T 100 100 T 150 100 T 200 100 T 250 100 T 300 100 T 350 100 T 400 100 V 120 H 0 Z"
            />
          </svg>
          {[
            ["Yacht 56 ft · 12 guests", "Available", true],
            ["Yacht 75 ft · 25 guests", "Booked", false],
            ["Speed boat · 8 guests", "Available", true],
          ].map(([name, state, ok]) => (
            <div className="mock__row" key={String(name)}>
              <span>{name}</span>
              <span className={`mock__pill ${ok ? "is-ok" : "is-warn"}`}>{state}</span>
            </div>
          ))}
          <div className="mock__cart">⚓ Confirm booking</div>
        </div>
      </div>
    );
  }

  // Storefront
  return (
    <div className="mock">
      <div className="mock__bar">
        <i />
        <i />
        <i />
        <span>e-cart · shop</span>
      </div>
      <div className="mock__body mock__grid">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div className="mock__product" key={i}>
            <div className="mock__thumb" />
            <span className="mock__line" style={{ width: "80%" }} />
            <span className="mock__price">₹{(i + 2) * 249}</span>
          </div>
        ))}
        <div className="mock__cart">🛒 3 in cart · Checkout</div>
      </div>
    </div>
  );
}
