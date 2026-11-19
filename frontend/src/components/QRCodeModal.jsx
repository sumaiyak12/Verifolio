export default function QRCodeModal({ isOpen, onClose, url }) {
  if (!isOpen) return null;

  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url || window.location.href)}`;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}>
      <div className="card" style={{ maxWidth: "400px", width: "90%", textAlign: "center", position: "relative" }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            fontSize: "1.4rem",
            cursor: "pointer"
          }}
        >
          ✕
        </button>

        <h2 className="page-title" style={{ fontSize: "1.4rem" }}>📱 Share Digital Passport</h2>
        <p className="page-desc" style={{ marginBottom: "20px" }}>
          Scan QR code for instant mobile access to this verified candidate portfolio.
        </p>

        <div style={{ background: "#fff", padding: "16px", borderRadius: "12px", display: "inline-block", marginBottom: "16px" }}>
          <img src={qrApiUrl} alt="Portfolio QR Code" style={{ width: "200px", height: "200px", display: "block" }} />
        </div>

        <div style={{ fontSize: "0.85rem", color: "var(--accent-secondary)", wordBreak: "break-all", marginBottom: "20px" }}>
          {url || window.location.href}
        </div>

        <button onClick={onClose} className="btn btn-secondary" style={{ width: "100%" }}>
          Done
        </button>
      </div>
    </div>
  );
}
