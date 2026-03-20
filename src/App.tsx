import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

export function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "user">("admin");
  const [authRole, setAuthRole] = useState<"none" | "admin" | "user">("none");
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot">(
    "login",
  );
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] =
    useState(false);
  const [adminSection, setAdminSection] = useState<
    | "inicio"
    | "crear-liga"
    | "ver-liga"
    | "ver-equipo"
    | "ver-jugadores"
    | "fixture"
    | "comet"
    | "jugadores-activos"
    | "sanciones"
  >("crear-liga");
  const [adminSummaryPanel, setAdminSummaryPanel] = useState<0 | 1 | 2>(0);
  const [error, setError] = useState("");
  const [ligas, setLigas] = useState<
    { id: number; nombre: string; sistema: string }[]
  >([
    { id: 1, nombre: "Liga Apertura 2026", sistema: "Todos contra todos" },
    { id: 2, nombre: "Copa Invierno", sistema: "Eliminación directa" },
  ]);
  const [ligaEditandoId, setLigaEditandoId] = useState<number | null>(null);
  const [equipos, setEquipos] = useState<
    {
      id: number;
      nombre: string;
      abreviatura: string;
      ligaId: number;
      jugadores: string[];
      cuerpoTecnico: string[];
      logoUrl?: string;
      presidente?: string;
      delegado?: string;
      telefonoDelegado?: string;
    }[]
  >([
    {
      id: 1,
      nombre: "Atlético Centro",
      abreviatura: "ATL",
      ligaId: 1,
      jugadores: ["Juan Pérez", "Carlos López", "Miguel Díaz"],
      cuerpoTecnico: ["DT: Diego Ramírez", "PF: Jorge Soto"],
      presidente: "Roberto García",
      delegado: "Ana Martínez",
      telefonoDelegado: "300 123 4567",
    },
    {
      id: 2,
      nombre: "Unión Norte",
      abreviatura: "UNI",
      ligaId: 1,
      jugadores: ["Andrés Gómez", "Luis Herrera"],
      cuerpoTecnico: ["DT: Martín Silva"],
      presidente: "Luis Fernández",
      delegado: "Carmen López",
      telefonoDelegado: "310 987 6543",
    },
  ]);
  const [equipoEditandoId, setEquipoEditandoId] = useState<number | null>(null);
  const [ligaSeleccionadaId, setLigaSeleccionadaId] = useState<number | null>(
    null,
  );
  const [mostrarFormCrearEquipo, setMostrarFormCrearEquipo] = useState(false);
  const [cometSearch, setCometSearch] = useState("");
  const [jugadoresInscritos, setJugadoresInscritos] = useState<
    {
      id: number;
      nombreCompleto: string;
      documento: string;
      fechaNacimiento: string;
      posicion: string;
      eps: string;
      pagoMetodo: string;
      pagado: boolean;
      equipo: string;
      liga: string;
      fotoUrl?: string;
    }[]
  >([]);
  const [jugadorCarnetId, setJugadorCarnetId] = useState<number | null>(null);
  const carnetRef = useRef<HTMLDivElement | null>(null);
  const [userSection, setUserSection] = useState<
    | "inicio"
    | "mi-equipo"
    | "mis-partidos"
    | "tabla-posiciones"
    | "goleadores"
    | "galeria"
    | "inscribir-jugadores"
  >("inicio");
  const [ligaInscripcionId, setLigaInscripcionId] = useState<number | null>(
    null,
  );
  const [equipoInscripcionId, setEquipoInscripcionId] = useState<number | null>(
    null,
  );

  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );
  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const isMobile = viewportWidth <= 768;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Credenciales de ejemplo para cada tipo de usuario.
    const adminEmail = "sistemas@chalosport.com";
    const adminPassword = "123456";

    const userEmail = "user@chalosport.com";
    const userPassword = "123456";

    const isAdminValid =
      role === "admin" && email === adminEmail && password === adminPassword;
    const isUserValid =
      role === "user" && email === userEmail && password === userPassword;

    if (isAdminValid) {
      setAuthRole("admin");
      setError("");
      return;
    }

    if (isUserValid) {
      setAuthRole("user");
      setError("");
      return;
    }

    setError("Correo o contraseña incorrectos.");
  };

  if (authRole === "none") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          background: "#020617",
          color: "#e5e7eb",
        }}
      >
        {/* Lado izquierdo: imagen con letrero pequeño dentro, en un costado inferior */}
        <div
          style={{
            flex: 1,
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-start",
            padding: isMobile ? "1.6rem 1.1rem" : "2.5rem 2rem",
            backgroundImage: 'url("/logo chalosport.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              textAlign: "left",
              maxWidth: "260px",
              width: "100%",
              padding: "1rem 1.1rem",
              borderRadius: "1.25rem",
              background:
                "linear-gradient(160deg, rgba(15,23,42,0.97) 0%, rgba(15,23,42,0.92) 55%, rgba(30,64,175,0.2) 100%)",
              boxShadow:
                "0 18px 36px rgba(0,0,0,0.6), 0 0 0 1px rgba(15,23,42,0.9)",
              border: "1px solid rgba(148,163,184,0.18)",
              backdropFilter: "blur(10px)",
            }}
          >
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#93c5fd",
                marginBottom: "0.5rem",
                fontWeight: 600,
              }}
            >
              Gestión de torneos
            </p>
            <h1
              style={{
                fontSize: "1.3rem",
                lineHeight: 1.25,
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#f8fafc",
                letterSpacing: "-0.01em",
              }}
            >
              Organiza tus torneos de forma profesional.
            </h1>
            <p
              style={{
                fontSize: "0.75rem",
                lineHeight: 1.45,
                color: "#cbd5e1",
                maxWidth: "100%",
              }}
            >
              Crea torneos, registra equipos y lleva el control de resultados en
              una sola plataforma sencilla de usar.
            </p>
          </div>
        </div>

        {/* Lado derecho: card de login */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: isMobile ? "flex-start" : "center",
            justifyContent: "center",
            padding: isMobile ? "1.4rem 1.1rem" : "2.5rem",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "400px",
              padding: "2.3rem 2.2rem",
              borderRadius: "1.5rem",
              background:
                "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(30,64,175,0.9))",
              boxShadow:
                "0 28px 70px rgba(15,23,42,0.95), 0 0 0 1px rgba(148,163,184,0.35)",
              border: "1px solid rgba(148,163,184,0.35)",
              backdropFilter: "blur(18px)",
            }}
          >
            <header style={{ marginBottom: "1.6rem" }}>
              <h2
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 500,
                  marginBottom: "0.5rem",
                  color: "#e5edff",
                }}
              >
                {authMode === "login"
                  ? "Iniciar sesión"
                  : authMode === "register"
                    ? "Crear cuenta"
                    : "Recuperar contraseña"}
              </h2>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#cbd5f5",
                }}
              >
                {authMode === "login"
                  ? "Entra para administrar o ver tus torneos."
                  : authMode === "register"
                    ? "Regístrate para gestionar o participar en torneos."
                    : "Ingresa tu correo y te enviaremos un enlace para que puedas restablecer tu contraseña."}
              </p>
            </header>

            {authMode === "login" && (
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginBottom: "1.1rem",
                  fontSize: "0.8rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setRole("admin");
                    setError("");
                  }}
                  style={{
                    flex: 1,
                    padding: "0.45rem 0.6rem",
                    borderRadius: "999px",
                    border:
                      role === "admin"
                        ? "1px solid rgba(96, 165, 250, 1)"
                        : "1px solid rgba(55, 65, 81, 0.9)",
                    background:
                      role === "admin"
                        ? "linear-gradient(135deg, rgba(37, 99, 235, 0.85), rgba(30, 64, 175, 0.9))"
                        : "rgba(15, 23, 42, 0.95)",
                    color: role === "admin" ? "#f9fafb" : "#9ca3af",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                  }}
                >
                  Administrador
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole("user");
                    setError("");
                  }}
                  style={{
                    flex: 1,
                    padding: "0.45rem 0.6rem",
                    borderRadius: "999px",
                    border:
                      role === "user"
                        ? "1px solid rgba(96, 165, 250, 1)"
                        : "1px solid rgba(55, 65, 81, 0.9)",
                    background:
                      role === "user"
                        ? "linear-gradient(135deg, rgba(37, 99, 235, 0.85), rgba(30, 64, 175, 0.9))"
                        : "rgba(15, 23, 42, 0.95)",
                    color: role === "user" ? "#f9fafb" : "#9ca3af",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                  }}
                >
                  Usuario
                </button>
              </div>
            )}

            {authMode === "login" ? (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                  <label
                    htmlFor="email"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="tu-correo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                  <label
                    htmlFor="password"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type={showLoginPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: "-0.25rem",
                    marginBottom: "0.95rem",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.8rem",
                      color: "#9ca3af",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={showLoginPassword}
                      onChange={(e) => setShowLoginPassword(e.target.checked)}
                    />
                    Ver contraseña
                  </label>
                </div>

                {error && (
                  <p
                    style={{
                      marginBottom: "0.9rem",
                      fontSize: "0.8rem",
                      color: "#f97373",
                    }}
                  >
                    {error}
                  </p>
                )}

                <div
                  style={{
                    marginBottom: "1.25rem",
                    textAlign: "right",
                  }}
                >
                  <button
                    type="button"
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      fontSize: "0.8rem",
                      color: "#60a5fa",
                      cursor: "pointer",
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                    }}
                    onClick={() => {
                      setAuthMode("forgot");
                      setError("");
                    }}
                  >
                    Olvidé mi contraseña
                  </button>
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.9rem",
                    border: "none",
                    background:
                      "linear-gradient(135deg, #4f46e5, #2563eb, #0ea5e9)",
                    color: "#f9fafb",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    boxShadow: "0 18px 40px rgba(37,99,235,0.55)",
                  }}
                >
                  Entrar
                </button>
              </form>
            ) : authMode === "register" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Registro simulado. Aquí conectaríamos el backend.");
                }}
              >
                <div style={{ marginBottom: "1rem" }}>
                  <label
                    htmlFor="registro-nombre"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Nombre completo
                  </label>
                  <input
                    id="registro-nombre"
                    name="registro-nombre"
                    type="text"
                    required
                    placeholder="Tu nombre"
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(75, 85, 99, 0.9)",
                      backgroundColor: "#020617",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div style={{ marginBottom: "0.9rem" }}>
                  <label
                    htmlFor="registro-email"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="registro-email"
                    name="registro-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="tu-correo@ejemplo.com"
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div style={{ marginBottom: "0.9rem" }}>
                  <label
                    htmlFor="registro-password"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="registro-password"
                    name="registro-password"
                    type={showRegisterPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    placeholder="••••••••"
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: "-0.25rem",
                    marginBottom: "0.95rem",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.8rem",
                      color: "#9ca3af",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={showRegisterPassword}
                      onChange={(e) =>
                        setShowRegisterPassword(e.target.checked)
                      }
                    />
                    Ver contraseña
                  </label>
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label
                    htmlFor="registro-password2"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Confirmar contraseña
                  </label>
                  <input
                    id="registro-password2"
                    name="registro-password2"
                    type={showRegisterConfirmPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    placeholder="Repite la contraseña"
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: "-0.25rem",
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.8rem",
                      color: "#9ca3af",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={showRegisterConfirmPassword}
                      onChange={(e) =>
                        setShowRegisterConfirmPassword(e.target.checked)
                      }
                    />
                    Ver confirmar
                  </label>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                    marginBottom: "1rem",
                  }}
                >
                  <button
                    type="button"
                    style={{
                      width: "100%",
                      padding: "0.55rem 0.75rem",
                      borderRadius: "0.9rem",
                      border: "none",
                      backgroundColor: "#1d4ed8",
                      color: "#f9fafb",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Continuar con Google
                  </button>
                  <button
                    type="button"
                    style={{
                      width: "100%",
                      padding: "0.55rem 0.75rem",
                      borderRadius: "0.9rem",
                      border: "none",
                      backgroundColor: "#1d4ed8",
                      color: "#f9fafb",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Continuar con Facebook
                  </button>
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.9rem",
                    border: "none",
                    background:
                      "linear-gradient(135deg, #4f46e5, #2563eb, #0ea5e9)",
                    color: "#f9fafb",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    boxShadow: "0 18px 40px rgba(37,99,235,0.55)",
                  }}
                >
                  Registrarme
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Si el correo está registrado, te enviaremos un enlace para recuperar tu contraseña.",
                  );
                  setAuthMode("login");
                }}
              >
                <div style={{ marginBottom: "1rem" }}>
                  <label
                    htmlFor="forgot-email"
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      marginBottom: "0.35rem",
                      color: "#e5e7eb",
                    }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="forgot-email"
                    name="forgot-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="tu-correo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(148,163,184,0.35)",
                      backgroundColor: "rgba(15,23,42,0.9)",
                      color: "#e5e7eb",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.9rem",
                    border: "none",
                    background:
                      "linear-gradient(135deg, #2563eb, #1d4ed8, #0ea5e9)",
                    color: "#f9fafb",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  }}
                >
                  Enviar enlace
                </button>
              </form>
            )}

            <div
              style={{
                marginTop: "0.9rem",
                fontSize: "0.8rem",
                textAlign: "center",
                color: "#9ca3af",
              }}
            >
              {authMode === "login" ? (
                <>
                  ¿No tienes cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setError("");
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      color: "#60a5fa",
                      cursor: "pointer",
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                    }}
                  >
                    Regístrate
                  </button>
                </>
              ) : (
                <>
                  ¿Ya tienes cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setError("");
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      color: "#60a5fa",
                      cursor: "pointer",
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                    }}
                  >
                    Inicia sesión
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista de plataforma de torneos (solo se ve si el login fue correcto)
  if (authRole === "admin") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#020617",
          backgroundImage: 'url("/logo chalosport.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "#e5e7eb",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <header
          style={{
            padding: "0.85rem 1.75rem",
            borderBottom: "1px solid rgba(31, 41, 55, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background:
              "linear-gradient(90deg, rgba(15,23,42,0.98), rgba(30,64,175,0.9))",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "0.75rem",
                background:
                  "radial-gradient(circle at 20% 20%, #facc15, #f97316, #7c2d12)",
              }}
            />
            <div>
              <div
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                }}
              >
                App Torneos
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#cbd5f5",
                  opacity: 0.9,
                }}
              >
                Panel de administración
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setAuthRole("none");
              setPassword("");
            }}
            style={{
              borderRadius: "999px",
              border: "1px solid rgba(148, 163, 184, 0.7)",
              padding: "0.35rem 0.9rem",
              background: "rgba(15, 23, 42, 0.85)",
              color: "#e5e7eb",
              fontSize: "0.8rem",
              cursor: "pointer",
            }}
          >
            Cerrar sesión
          </button>
        </header>

        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            padding: isMobile ? "1rem 1.1rem 1.25rem" : "1.5rem 1.75rem 2rem",
            gap: isMobile ? "1rem" : "1.5rem",
          }}
        >
          {/* Menú lateral izquierdo */}
          <nav
            style={{
              width: isMobile ? "100%" : "220px",
              borderRadius: "1rem",
              background:
                "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(17,24,39,0.96))",
              border: "1px solid rgba(31, 41, 55, 1)",
              padding: "1rem 0.75rem",
              boxSizing: "border-box",
            }}
          >
            <p
              style={{
                fontSize: "0.78rem",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                color: "#6b7280",
                padding: "0 0.5rem 0.75rem",
              }}
            >
              Menú
            </p>
            {[
              { key: "inicio", label: "Inicio" },
              { key: "crear-liga", label: "Crear liga" },
              { key: "ver-liga", label: "Ver liga" },
              { key: "ver-equipo", label: "Ver equipo" },
              { key: "ver-jugadores", label: "Ver jugadores" },
              { key: "fixture", label: "Fixture" },
              { key: "comet", label: "Comet" },
              { key: "jugadores-activos", label: "Jugadores activos" },
              { key: "sanciones", label: "Sanciones" },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  if (item.key === "ver-liga") {
                    setLigaSeleccionadaId(null);
                    setMostrarFormCrearEquipo(false);
                  }
                  setAdminSection(
                    item.key as
                      | "crear-liga"
                      | "ver-liga"
                      | "ver-equipo"
                      | "ver-jugadores"
                      | "fixture"
                      | "comet"
                      | "jugadores-activos"
                      | "sanciones",
                  );
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  border:
                    adminSection === item.key
                      ? "1px solid rgba(59, 130, 246, 0.9)"
                      : "1px solid transparent",
                  background:
                    adminSection === item.key
                      ? "linear-gradient(135deg, rgba(37,99,235,0.85), rgba(30,64,175,0.95))"
                      : "none",
                  color: adminSection === item.key ? "#f9fafb" : "#e5e7eb",
                  fontSize: "0.85rem",
                  padding: "0.5rem 0.6rem",
                  borderRadius: "0.6rem",
                  cursor: "pointer",
                  marginBottom: "0.25rem",
                  transition: "background 150ms ease",
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Contenido principal */}
          <section
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : "minmax(0, 2.2fr) minmax(0, 1fr)",
              gap: "1.5rem",
            }}
          >
            <section
              style={{
                padding: "1.25rem 1.3rem",
                borderRadius: "1rem",
                background:
                  "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(17,24,39,0.96))",
                border: "1px solid rgba(31, 41, 55, 1)",
              }}
            >
              {adminSection === "inicio" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Inicio
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "1rem",
                    }}
                  >
                    Esta es la plataforma de administración de{" "}
                    <strong>App Torneos</strong>. Desde aquí puedes crear ligas,
                    registrar equipos, controlar jugadores, fixture y sanciones.
                  </p>
                  <ul
                    style={{
                      fontSize: "0.85rem",
                      color: "#e5e7eb",
                      paddingLeft: "1.1rem",
                    }}
                  >
                    <li>
                      Usa <strong>Crear liga</strong> para configurar nuevas
                      competiciones.
                    </li>
                    <li>
                      Gestiona equipos y jugadores desde{" "}
                      <strong>Ver equipo</strong> y{" "}
                      <strong>Ver jugadores</strong>.
                    </li>
                    <li>
                      Controla el calendario en <strong>Fixture</strong> y el
                      estado de cada jugador en{" "}
                      <strong>Jugadores activos</strong> y{" "}
                      <strong>Sanciones</strong>.
                    </li>
                  </ul>
                </>
              ) : adminSection === "crear-liga" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.25rem",
                    }}
                  >
                    Crear liga
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "1.1rem",
                    }}
                  >
                    Completa la información básica para registrar una nueva
                    liga.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const data = new FormData(form);
                      const nombre = String(
                        data.get("nombre-liga") || "",
                      ).trim();
                      const sistemaValue = String(
                        data.get("sistema-juego") || "",
                      ).trim();

                      if (!nombre || !sistemaValue) return;

                      setLigas((prev) => [
                        ...prev,
                        {
                          id:
                            prev.length > 0
                              ? Math.max(...prev.map((l) => l.id)) + 1
                              : 1,
                          nombre,
                          sistema:
                            sistemaValue === "todos-contra-todos"
                              ? "Todos contra todos"
                              : sistemaValue === "fase-grupos"
                                ? "Fase de grupos"
                                : sistemaValue === "eliminacion-directa"
                                  ? "Eliminación directa"
                                  : "Mixto (grupos + eliminación)",
                        },
                      ]);

                      form.reset();
                      setAdminSection("ver-liga");
                    }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.85rem",
                      maxWidth: "520px",
                    }}
                  >
                    <div>
                      <label
                        htmlFor="nombre-liga"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          marginBottom: "0.35rem",
                          color: "#e5e7eb",
                        }}
                      >
                        Nombre de la liga
                      </label>
                      <input
                        id="nombre-liga"
                        name="nombre-liga"
                        type="text"
                        required
                        placeholder="Ej. Liga Apertura 2026"
                        style={{
                          width: "100%",
                          padding: "0.6rem 0.7rem",
                          borderRadius: "0.75rem",
                          border: "1px solid rgba(75, 85, 99, 0.9)",
                          backgroundColor: "#020617",
                          color: "#e5e7eb",
                          fontSize: "0.9rem",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="foto-liga"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          marginBottom: "0.35rem",
                          color: "#e5e7eb",
                        }}
                      >
                        Foto / escudo de la liga
                      </label>
                      <input
                        id="foto-liga"
                        name="foto-liga"
                        type="file"
                        accept="image/*"
                        style={{
                          width: "100%",
                          fontSize: "0.85rem",
                          color: "#e5e7eb",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reglamento"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          marginBottom: "0.35rem",
                          color: "#e5e7eb",
                        }}
                      >
                        Reglamento
                      </label>
                      <textarea
                        id="reglamento"
                        name="reglamento"
                        rows={4}
                        placeholder="Describe las reglas principales de la liga (puntos por victoria, empates, desempates, etc.)"
                        style={{
                          width: "100%",
                          padding: "0.6rem 0.7rem",
                          borderRadius: "0.75rem",
                          border: "1px solid rgba(75, 85, 99, 0.9)",
                          backgroundColor: "#020617",
                          color: "#e5e7eb",
                          fontSize: "0.9rem",
                          outline: "none",
                          boxSizing: "border-box",
                          resize: "vertical",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sistema-juego"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          marginBottom: "0.35rem",
                          color: "#e5e7eb",
                        }}
                      >
                        Sistema de juego
                      </label>
                      <select
                        id="sistema-juego"
                        name="sistema-juego"
                        defaultValue=""
                        required
                        style={{
                          width: "100%",
                          padding: "0.6rem 0.7rem",
                          borderRadius: "0.75rem",
                          border: "1px solid rgba(75, 85, 99, 0.9)",
                          backgroundColor: "#020617",
                          color: "#e5e7eb",
                          fontSize: "0.9rem",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      >
                        <option value="" disabled>
                          Selecciona un sistema
                        </option>
                        <option value="todos-contra-todos">
                          Todos contra todos
                        </option>
                        <option value="fase-grupos">Fase de grupos</option>
                        <option value="eliminacion-directa">
                          Eliminación directa
                        </option>
                        <option value="mixto">
                          Mixto (grupos + eliminación)
                        </option>
                      </select>
                    </div>

                    <div
                      style={{
                        marginTop: "0.5rem",
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: "0.5rem",
                      }}
                    >
                      <button
                        type="button"
                        style={{
                          padding: "0.55rem 0.9rem",
                          borderRadius: "0.8rem",
                          border: "1px solid rgba(75, 85, 99, 0.9)",
                          backgroundColor: "transparent",
                          color: "#e5e7eb",
                          fontSize: "0.85rem",
                          cursor: "pointer",
                        }}
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        style={{
                          padding: "0.55rem 1.1rem",
                          borderRadius: "0.8rem",
                          border: "none",
                          background:
                            "linear-gradient(135deg, #2563eb, #1d4ed8, #0ea5e9)",
                          color: "#f9fafb",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          cursor: "pointer",
                        }}
                      >
                        Guardar liga
                      </button>
                    </div>
                  </form>
                </>
              ) : adminSection === "ver-liga" ? (
                <>
                  {ligaSeleccionadaId == null ? (
                    <>
                      <h2
                        style={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          marginBottom: "0.5rem",
                        }}
                      >
                        Ligas creadas
                      </h2>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#9ca3af",
                          marginBottom: "1rem",
                        }}
                      >
                        Haz clic en una liga para ver los equipos que
                        participan.
                      </p>
                      {ligas.length === 0 ? (
                        <div
                          style={{
                            padding: "0.9rem 0.95rem",
                            borderRadius: "0.85rem",
                            border: "1px dashed rgba(55, 65, 81, 0.9)",
                            fontSize: "0.85rem",
                            color: "#9ca3af",
                          }}
                        >
                          Aún no hay ligas creadas. Usa{" "}
                          <strong>Crear liga</strong> para agregar la primera.
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.6rem",
                          }}
                        >
                          {ligas.map((liga) => (
                            <button
                              key={liga.id}
                              type="button"
                              onClick={() => setLigaSeleccionadaId(liga.id)}
                              style={{
                                display: "block",
                                width: "100%",
                                textAlign: "left",
                                padding: "0.9rem 1rem",
                                borderRadius: "0.9rem",
                                border: "1px solid rgba(55,65,81,0.9)",
                                background:
                                  "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,64,175,0.25))",
                                color: "#e5e7eb",
                                cursor: "pointer",
                                fontSize: "0.95rem",
                                fontWeight: 500,
                              }}
                            >
                              <div>{liga.nombre}</div>
                              <div
                                style={{
                                  fontSize: "0.78rem",
                                  color: "#9ca3af",
                                  marginTop: "0.25rem",
                                }}
                              >
                                {liga.sistema}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : mostrarFormCrearEquipo ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMostrarFormCrearEquipo(false)}
                        style={{
                          marginBottom: "0.75rem",
                          padding: "0.35rem 0.6rem",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(148,163,184,0.5)",
                          background: "transparent",
                          color: "#94a3b8",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                      >
                        ← Volver a equipos
                      </button>
                      <h2
                        style={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          marginBottom: "0.5rem",
                        }}
                      >
                        Crear equipo
                      </h2>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#9ca3af",
                          marginBottom: "1rem",
                        }}
                      >
                        Completa los datos del nuevo equipo de la liga.
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const form = e.currentTarget;
                          const data = new FormData(form);
                          const nombre = String(
                            data.get("equipo-nombre") || "",
                          ).trim();
                          const presidente = String(
                            data.get("equipo-presidente") || "",
                          ).trim();
                          const delegado = String(
                            data.get("equipo-delegado") || "",
                          ).trim();
                          const telefonoDelegado = String(
                            data.get("equipo-telefono") || "",
                          ).trim();
                          const logoFile = data.get(
                            "equipo-logo",
                          ) as File | null;
                          if (!nombre) return;
                          const nextId =
                            equipos.length > 0
                              ? Math.max(...equipos.map((eq) => eq.id)) + 1
                              : 1;
                          const abreviatura =
                            nombre.slice(0, 3).toUpperCase() || "EQ";
                          const logoUrl =
                            logoFile &&
                            logoFile instanceof File &&
                            logoFile.size > 0
                              ? URL.createObjectURL(logoFile)
                              : undefined;
                          setEquipos((prev) => [
                            ...prev,
                            {
                              id: nextId,
                              nombre,
                              abreviatura,
                              ligaId: ligaSeleccionadaId!,
                              jugadores: [],
                              cuerpoTecnico: [],
                              logoUrl,
                              presidente: presidente || undefined,
                              delegado: delegado || undefined,
                              telefonoDelegado: telefonoDelegado || undefined,
                            },
                          ]);
                          setMostrarFormCrearEquipo(false);
                          form.reset();
                        }}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.85rem",
                          maxWidth: "360px",
                        }}
                      >
                        <div>
                          <label
                            htmlFor="equipo-nombre"
                            style={{
                              display: "block",
                              fontSize: "0.85rem",
                              marginBottom: "0.35rem",
                              color: "#e5e7eb",
                            }}
                          >
                            Nombre del equipo
                          </label>
                          <input
                            id="equipo-nombre"
                            name="equipo-nombre"
                            type="text"
                            required
                            placeholder="Ej. Club Deportivo Sur"
                            style={{
                              width: "100%",
                              padding: "0.6rem 0.75rem",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(75,85,99,0.9)",
                              backgroundColor: "#020617",
                              color: "#e5e7eb",
                              fontSize: "0.9rem",
                              outline: "none",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="equipo-logo"
                            style={{
                              display: "block",
                              fontSize: "0.85rem",
                              marginBottom: "0.35rem",
                              color: "#e5e7eb",
                            }}
                          >
                            Logo del equipo
                          </label>
                          <input
                            id="equipo-logo"
                            name="equipo-logo"
                            type="file"
                            accept="image/*"
                            style={{
                              width: "100%",
                              padding: "0.5rem",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(75,85,99,0.9)",
                              backgroundColor: "#020617",
                              color: "#e5e7eb",
                              fontSize: "0.85rem",
                              outline: "none",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="equipo-presidente"
                            style={{
                              display: "block",
                              fontSize: "0.85rem",
                              marginBottom: "0.35rem",
                              color: "#e5e7eb",
                            }}
                          >
                            Presidente
                          </label>
                          <input
                            id="equipo-presidente"
                            name="equipo-presidente"
                            type="text"
                            placeholder="Nombre del presidente"
                            style={{
                              width: "100%",
                              padding: "0.6rem 0.75rem",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(75,85,99,0.9)",
                              backgroundColor: "#020617",
                              color: "#e5e7eb",
                              fontSize: "0.9rem",
                              outline: "none",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="equipo-delegado"
                            style={{
                              display: "block",
                              fontSize: "0.85rem",
                              marginBottom: "0.35rem",
                              color: "#e5e7eb",
                            }}
                          >
                            Delegado
                          </label>
                          <input
                            id="equipo-delegado"
                            name="equipo-delegado"
                            type="text"
                            placeholder="Nombre del delegado"
                            style={{
                              width: "100%",
                              padding: "0.6rem 0.75rem",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(75,85,99,0.9)",
                              backgroundColor: "#020617",
                              color: "#e5e7eb",
                              fontSize: "0.9rem",
                              outline: "none",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="equipo-telefono"
                            style={{
                              display: "block",
                              fontSize: "0.85rem",
                              marginBottom: "0.35rem",
                              color: "#e5e7eb",
                            }}
                          >
                            Teléfono del delegado
                          </label>
                          <input
                            id="equipo-telefono"
                            name="equipo-telefono"
                            type="tel"
                            placeholder="Ej. 300 123 4567"
                            style={{
                              width: "100%",
                              padding: "0.6rem 0.75rem",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(75,85,99,0.9)",
                              backgroundColor: "#020617",
                              color: "#e5e7eb",
                              fontSize: "0.9rem",
                              outline: "none",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                        <button
                          type="submit"
                          style={{
                            padding: "0.65rem 1rem",
                            borderRadius: "0.75rem",
                            border: "none",
                            background:
                              "linear-gradient(135deg, #2563eb, #1d4ed8)",
                            color: "#f9fafb",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            cursor: "pointer",
                          }}
                        >
                          Crear equipo
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setLigaSeleccionadaId(null);
                          setMostrarFormCrearEquipo(false);
                        }}
                        style={{
                          marginBottom: "0.75rem",
                          padding: "0.35rem 0.6rem",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(148,163,184,0.5)",
                          background: "transparent",
                          color: "#94a3b8",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                      >
                        ← Volver a ligas
                      </button>
                      {(() => {
                        const liga = ligas.find(
                          (l) => l.id === ligaSeleccionadaId,
                        );
                        const equiposLiga = equipos.filter(
                          (e) => e.ligaId === ligaSeleccionadaId,
                        );
                        return (
                          <>
                            <h2
                              style={{
                                fontSize: "1rem",
                                fontWeight: 600,
                                marginBottom: "0.25rem",
                              }}
                            >
                              {liga?.nombre ?? "Liga"}
                            </h2>
                            <p
                              style={{
                                fontSize: "0.85rem",
                                color: "#9ca3af",
                                marginBottom: "1rem",
                              }}
                            >
                              Equipos que participan en esta liga.
                            </p>
                            {equiposLiga.length === 0 ? (
                              <div
                                style={{
                                  padding: "1rem",
                                  borderRadius: "0.85rem",
                                  border: "1px dashed rgba(55,65,81,0.9)",
                                  fontSize: "0.85rem",
                                  color: "#9ca3af",
                                  marginBottom: "0.75rem",
                                }}
                              >
                                No hay equipos en esta liga.
                              </div>
                            ) : (
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "0.75rem",
                                  marginBottom: "0.75rem",
                                }}
                              >
                                {equiposLiga.map((equipo) => {
                                  const jugadoresInscritosEquipo =
                                    jugadoresInscritos.filter(
                                      (j) => j.equipo === equipo.nombre,
                                    );
                                  const todosJugadores = [
                                    ...equipo.jugadores,
                                    ...jugadoresInscritosEquipo.map(
                                      (j) => j.nombreCompleto,
                                    ),
                                  ];
                                  return (
                                    <div
                                      key={equipo.id}
                                      style={{
                                        padding: "1rem",
                                        borderRadius: "1rem",
                                        border: "1px solid rgba(55,65,81,0.9)",
                                        backgroundColor: "rgba(15,23,42,0.9)",
                                      }}
                                    >
                                      <div
                                        style={{
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "0.75rem",
                                          marginBottom: "0.6rem",
                                        }}
                                      >
                                        {equipo.logoUrl ? (
                                          <img
                                            src={equipo.logoUrl}
                                            alt=""
                                            style={{
                                              width: "40px",
                                              height: "40px",
                                              borderRadius: "0.5rem",
                                              objectFit: "cover",
                                            }}
                                          />
                                        ) : (
                                          <div
                                            style={{
                                              width: "40px",
                                              height: "40px",
                                              borderRadius: "0.5rem",
                                              background:
                                                "linear-gradient(135deg, #334155, #1e293b)",
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                              fontSize: "0.75rem",
                                              fontWeight: 700,
                                              color: "#94a3b8",
                                            }}
                                          >
                                            {equipo.abreviatura}
                                          </div>
                                        )}
                                        <div style={{ flex: 1 }}>
                                          <div
                                            style={{
                                              fontWeight: 600,
                                              fontSize: "0.95rem",
                                            }}
                                          >
                                            {equipo.nombre}
                                          </div>
                                          {equipo.presidente && (
                                            <div
                                              style={{
                                                fontSize: "0.78rem",
                                                color: "#9ca3af",
                                              }}
                                            >
                                              Presidente: {equipo.presidente}
                                            </div>
                                          )}
                                          {equipo.delegado && (
                                            <div
                                              style={{
                                                fontSize: "0.78rem",
                                                color: "#9ca3af",
                                              }}
                                            >
                                              Delegado: {equipo.delegado}
                                              {equipo.telefonoDelegado
                                                ? ` · ${equipo.telefonoDelegado}`
                                                : ""}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      <div
                                        style={{
                                          fontSize: "0.8rem",
                                          color: "#cbd5e1",
                                          marginTop: "0.5rem",
                                        }}
                                      >
                                        <strong>Jugadores</strong> (
                                        {todosJugadores.length})
                                        {todosJugadores.length > 0 ? (
                                          <ul
                                            style={{
                                              margin: "0.35rem 0 0 1rem",
                                              padding: 0,
                                            }}
                                          >
                                            {todosJugadores.map((nombre, i) => (
                                              <li key={i}>{nombre}</li>
                                            ))}
                                          </ul>
                                        ) : (
                                          <span
                                            style={{
                                              marginLeft: "0.35rem",
                                              color: "#9ca3af",
                                            }}
                                          >
                                            {" "}
                                            Ninguno inscrito aún.
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => setMostrarFormCrearEquipo(true)}
                              style={{
                                padding: "0.5rem 0.9rem",
                                borderRadius: "0.75rem",
                                border: "1px solid rgba(96,165,250,0.8)",
                                background:
                                  "linear-gradient(135deg, rgba(37,99,235,0.4), rgba(30,64,175,0.5))",
                                color: "#bfdbfe",
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                cursor: "pointer",
                              }}
                            >
                              + Crear equipo
                            </button>
                          </>
                        );
                      })()}
                    </>
                  )}
                </>
              ) : adminSection === "ver-equipo" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Equipos
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "1rem",
                    }}
                  >
                    Consulta los equipos, su liga, plantel y cuerpo técnico.
                  </p>

                  {equipos.length === 0 ? (
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      Aún no hay equipos registrados. Más adelante agregaremos
                      un formulario para crearlos.
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.6rem",
                      }}
                    >
                      {equipos.map((equipo) => {
                        const liga = ligas.find((l) => l.id === equipo.ligaId);
                        const enEdicion = equipoEditandoId === equipo.id;

                        return (
                          <div
                            key={equipo.id}
                            style={{
                              borderRadius: "0.9rem",
                              border: "1px solid rgba(55, 65, 81, 0.9)",
                              backgroundColor: "rgba(15, 23, 42, 0.9)",
                              padding: "0.8rem 0.85rem",
                              display: "grid",
                              gridTemplateColumns: "auto minmax(0, 1.8fr) auto",
                              gap: "0.8rem",
                              alignItems: "stretch",
                            }}
                          >
                            {/* Escudo/abreviatura */}
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <div
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  borderRadius: "999px",
                                  background:
                                    "radial-gradient(circle at 20% 20%, #eff6ff, #60a5fa)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "0.85rem",
                                  fontWeight: 700,
                                  color: "#1f2937",
                                }}
                              >
                                {equipo.abreviatura}
                              </div>
                            </div>

                            {/* Info básica (sin listas, enfoque en equipo) */}
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.35rem",
                                minWidth: 0,
                              }}
                            >
                              {enEdicion ? (
                                <>
                                  <input
                                    defaultValue={equipo.nombre}
                                    onBlur={(e) => {
                                      const nuevoNombre = e.target.value.trim();
                                      if (!nuevoNombre) return;
                                      setEquipos((prev) =>
                                        prev.map((eq) =>
                                          eq.id === equipo.id
                                            ? { ...eq, nombre: nuevoNombre }
                                            : eq,
                                        ),
                                      );
                                    }}
                                    style={{
                                      width: "100%",
                                      marginBottom: "0.25rem",
                                      padding: "0.35rem 0.5rem",
                                      borderRadius: "0.6rem",
                                      border: "1px solid rgba(75, 85, 99, 0.9)",
                                      backgroundColor: "#020617",
                                      color: "#e5e7eb",
                                      fontSize: "0.85rem",
                                      outline: "none",
                                    }}
                                  />
                                  <input
                                    defaultValue={equipo.abreviatura}
                                    onBlur={(e) => {
                                      const nuevaAbrev = e.target.value
                                        .trim()
                                        .toUpperCase();
                                      if (!nuevaAbrev) return;
                                      setEquipos((prev) =>
                                        prev.map((eq) =>
                                          eq.id === equipo.id
                                            ? {
                                                ...eq,
                                                abreviatura: nuevaAbrev.slice(
                                                  0,
                                                  4,
                                                ),
                                              }
                                            : eq,
                                        ),
                                      );
                                    }}
                                    style={{
                                      width: "100%",
                                      marginBottom: "0.25rem",
                                      padding: "0.3rem 0.5rem",
                                      borderRadius: "0.6rem",
                                      border: "1px solid rgba(75, 85, 99, 0.9)",
                                      backgroundColor: "#020617",
                                      color: "#9ca3af",
                                      fontSize: "0.78rem",
                                      outline: "none",
                                    }}
                                  />
                                </>
                              ) : (
                                <>
                                  <div
                                    style={{
                                      fontSize: "0.9rem",
                                      fontWeight: 500,
                                    }}
                                  >
                                    {equipo.nombre}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.78rem",
                                      color: "#9ca3af",
                                    }}
                                  >
                                    Liga: {liga?.nombre ?? "Sin liga"}
                                  </div>
                                </>
                              )}
                            </div>

                            {/* Acciones */}
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                alignItems: "flex-end",
                                gap: "0.4rem",
                              }}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setEquipoEditandoId(
                                    enEdicion ? null : equipo.id,
                                  )
                                }
                                style={{
                                  padding: "0.35rem 0.6rem",
                                  borderRadius: "999px",
                                  border: "1px solid rgba(96, 165, 250, 0.9)",
                                  backgroundColor: "transparent",
                                  color: "#bfdbfe",
                                  fontSize: "0.75rem",
                                  cursor: "pointer",
                                }}
                              >
                                {enEdicion ? "Listo" : "Editar"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `¿Eliminar el equipo "${equipo.nombre}"?`,
                                    )
                                  ) {
                                    setEquipos((prev) =>
                                      prev.filter((e) => e.id !== equipo.id),
                                    );
                                    if (equipoEditandoId === equipo.id) {
                                      setEquipoEditandoId(null);
                                    }
                                  }
                                }}
                                style={{
                                  padding: "0.35rem 0.6rem",
                                  borderRadius: "999px",
                                  border: "1px solid rgba(248, 113, 113, 0.9)",
                                  backgroundColor: "rgba(127, 29, 29, 0.85)",
                                  color: "#fee2e2",
                                  fontSize: "0.75rem",
                                  cursor: "pointer",
                                }}
                              >
                                Eliminar
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : adminSection === "ver-jugadores" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Jugadores por equipo
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "1rem",
                    }}
                  >
                    Lista completa de jugadores y cuerpo técnico por equipo.
                    Aquí puedes editar nombres o eliminar registros.
                  </p>

                  {equipos.length === 0 ? (
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      No hay equipos registrados todavía.
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.6rem",
                      }}
                    >
                      {equipos.map((equipo) => {
                        const liga = ligas.find((l) => l.id === equipo.ligaId);
                        return (
                          <div
                            key={equipo.id}
                            style={{
                              borderRadius: "0.9rem",
                              border: "1px solid rgba(55, 65, 81, 0.9)",
                              backgroundColor: "rgba(15, 23, 42, 0.9)",
                              padding: "0.8rem 0.85rem",
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.5rem",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.6rem",
                              }}
                            >
                              <div
                                style={{
                                  width: "34px",
                                  height: "34px",
                                  borderRadius: "999px",
                                  background:
                                    "radial-gradient(circle at 20% 20%, #eff6ff, #60a5fa)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "0.8rem",
                                  fontWeight: 700,
                                  color: "#1f2937",
                                }}
                              >
                                {equipo.abreviatura}
                              </div>
                              <div>
                                <div
                                  style={{
                                    fontSize: "0.9rem",
                                    fontWeight: 500,
                                  }}
                                >
                                  {equipo.nombre}
                                </div>
                                <div
                                  style={{
                                    fontSize: "0.78rem",
                                    color: "#9ca3af",
                                  }}
                                >
                                  Liga: {liga?.nombre ?? "Sin liga"}
                                </div>
                              </div>
                            </div>

                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns:
                                  "minmax(0, 1.1fr) minmax(0, 1fr)",
                                gap: "0.7rem",
                              }}
                            >
                              {/* Jugadores */}
                              <div>
                                <div
                                  style={{
                                    fontSize: "0.78rem",
                                    fontWeight: 600,
                                    marginBottom: "0.25rem",
                                  }}
                                >
                                  Jugadores
                                </div>
                                <ul
                                  style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    fontSize: "0.76rem",
                                    color: "#d1d5db",
                                  }}
                                >
                                  {equipo.jugadores.map((j, index) => (
                                    <li
                                      key={`${equipo.id}-jugador-${index}`}
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.3rem",
                                        marginBottom: "0.2rem",
                                      }}
                                    >
                                      <input
                                        defaultValue={j}
                                        onBlur={(e) => {
                                          const nuevoNombre =
                                            e.target.value.trim();
                                          if (!nuevoNombre) return;
                                          setEquipos((prev) =>
                                            prev.map((eq) =>
                                              eq.id === equipo.id
                                                ? {
                                                    ...eq,
                                                    jugadores: eq.jugadores.map(
                                                      (jug, idx) =>
                                                        idx === index
                                                          ? nuevoNombre
                                                          : jug,
                                                    ),
                                                  }
                                                : eq,
                                            ),
                                          );
                                        }}
                                        style={{
                                          flex: 1,
                                          padding: "0.25rem 0.4rem",
                                          borderRadius: "0.45rem",
                                          border:
                                            "1px solid rgba(75, 85, 99, 0.9)",
                                          backgroundColor: "#020617",
                                          color: "#e5e7eb",
                                          fontSize: "0.75rem",
                                          outline: "none",
                                        }}
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (
                                            window.confirm(
                                              `¿Eliminar al jugador "${j}"?`,
                                            )
                                          ) {
                                            setEquipos((prev) =>
                                              prev.map((eq) =>
                                                eq.id === equipo.id
                                                  ? {
                                                      ...eq,
                                                      jugadores:
                                                        eq.jugadores.filter(
                                                          (_jug, idx) =>
                                                            idx !== index,
                                                        ),
                                                    }
                                                  : eq,
                                              ),
                                            );
                                          }
                                        }}
                                        style={{
                                          padding: "0.15rem 0.35rem",
                                          borderRadius: "999px",
                                          border:
                                            "1px solid rgba(248,113,113,0.9)",
                                          backgroundColor:
                                            "rgba(127,29,29,0.9)",
                                          color: "#fee2e2",
                                          fontSize: "0.7rem",
                                          cursor: "pointer",
                                        }}
                                      >
                                        X
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Cuerpo técnico */}
                              <div>
                                <div
                                  style={{
                                    fontSize: "0.78rem",
                                    fontWeight: 600,
                                    marginBottom: "0.25rem",
                                  }}
                                >
                                  Cuerpo técnico
                                </div>
                                <ul
                                  style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    fontSize: "0.76rem",
                                    color: "#d1d5db",
                                  }}
                                >
                                  {equipo.cuerpoTecnico.map((c, index) => (
                                    <li
                                      key={`${equipo.id}-ct-${index}`}
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.3rem",
                                        marginBottom: "0.2rem",
                                      }}
                                    >
                                      <input
                                        defaultValue={c}
                                        onBlur={(e) => {
                                          const nuevo = e.target.value.trim();
                                          if (!nuevo) return;
                                          setEquipos((prev) =>
                                            prev.map((eq) =>
                                              eq.id === equipo.id
                                                ? {
                                                    ...eq,
                                                    cuerpoTecnico:
                                                      eq.cuerpoTecnico.map(
                                                        (miembro, idx) =>
                                                          idx === index
                                                            ? nuevo
                                                            : miembro,
                                                      ),
                                                  }
                                                : eq,
                                            ),
                                          );
                                        }}
                                        style={{
                                          flex: 1,
                                          padding: "0.25rem 0.4rem",
                                          borderRadius: "0.45rem",
                                          border:
                                            "1px solid rgba(75, 85, 99, 0.9)",
                                          backgroundColor: "#020617",
                                          color: "#e5e7eb",
                                          fontSize: "0.75rem",
                                          outline: "none",
                                        }}
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (
                                            window.confirm(
                                              `¿Eliminar "${c}" del cuerpo técnico?`,
                                            )
                                          ) {
                                            setEquipos((prev) =>
                                              prev.map((eq) =>
                                                eq.id === equipo.id
                                                  ? {
                                                      ...eq,
                                                      cuerpoTecnico:
                                                        eq.cuerpoTecnico.filter(
                                                          (_m, idx) =>
                                                            idx !== index,
                                                        ),
                                                    }
                                                  : eq,
                                              ),
                                            );
                                          }
                                        }}
                                        style={{
                                          padding: "0.15rem 0.35rem",
                                          borderRadius: "999px",
                                          border:
                                            "1px solid rgba(248,113,113,0.9)",
                                          backgroundColor:
                                            "rgba(127,29,29,0.9)",
                                          color: "#fee2e2",
                                          fontSize: "0.7rem",
                                          cursor: "pointer",
                                        }}
                                      >
                                        X
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : adminSection === "fixture" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Fixture por liga
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "0.9rem",
                    }}
                  >
                    Selecciona una liga para ver los enfrentamientos armados con
                    los equipos participantes.
                  </p>

                  {ligas.length === 0 ? (
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      No hay ligas configuradas. Primero crea una liga.
                    </div>
                  ) : (
                    <>
                      <div
                        style={{
                          marginBottom: "0.9rem",
                          display: "flex",
                          gap: "0.5rem",
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.85rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Liga:
                        </span>
                        <select
                          defaultValue={ligas[0]?.id ?? ""}
                          onChange={(e) => {
                            // For now, only used to recompute fixture below via FormData isn't needed;
                            // Computation reads from selected value again.
                          }}
                          id="fixture-liga-select"
                          style={{
                            padding: "0.45rem 0.6rem",
                            borderRadius: "0.7rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.85rem",
                          }}
                        >
                          {ligas.map((liga) => (
                            <option key={liga.id} value={liga.id}>
                              {liga.nombre}
                            </option>
                          ))}
                        </select>
                      </div>

                      {(() => {
                        const selectElement = document.getElementById(
                          "fixture-liga-select",
                        ) as HTMLSelectElement | null;
                        const selectedLigaId = selectElement
                          ? Number(selectElement.value)
                          : ligas[0]?.id;
                        const equiposLiga = equipos.filter(
                          (e) => e.ligaId === selectedLigaId,
                        );

                        if (equiposLiga.length < 2) {
                          return (
                            <div
                              style={{
                                padding: "0.9rem 0.95rem",
                                borderRadius: "0.85rem",
                                border: "1px dashed rgba(55, 65, 81, 0.9)",
                                fontSize: "0.85rem",
                                color: "#9ca3af",
                              }}
                            >
                              Esta liga necesita al menos dos equipos para
                              generar partidos.
                            </div>
                          );
                        }

                        const partidos: {
                          local: (typeof equiposLiga)[number];
                          visita: (typeof equiposLiga)[number];
                        }[] = [];

                        for (let i = 0; i < equiposLiga.length; i += 2) {
                          const local = equiposLiga[i];
                          const visita = equiposLiga[i + 1];
                          if (visita) {
                            partidos.push({ local, visita });
                          }
                        }

                        return (
                          <ul
                            style={{
                              listStyle: "none",
                              padding: 0,
                              margin: 0,
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.45rem",
                            }}
                          >
                            {partidos.map((p, index) => (
                              <li
                                key={`${p.local.id}-${p.visita.id}-${index}`}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  padding: "0.5rem 0.6rem",
                                  borderRadius: "0.7rem",
                                  backgroundColor: "rgba(15,23,42,0.95)",
                                  border: "1px solid rgba(55, 65, 81, 0.9)",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.35rem",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "26px",
                                      height: "26px",
                                      borderRadius: "999px",
                                      background:
                                        "radial-gradient(circle at 20% 20%, #eff6ff, #60a5fa)",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      fontSize: "0.7rem",
                                      fontWeight: 700,
                                      color: "#1f2937",
                                    }}
                                  >
                                    {p.local.abreviatura}
                                  </div>
                                  <span
                                    style={{
                                      fontSize: "0.82rem",
                                    }}
                                  >
                                    {p.local.nombre}
                                  </span>
                                </div>

                                <span
                                  style={{
                                    fontSize: "0.78rem",
                                    color: "#9ca3af",
                                  }}
                                >
                                  vs
                                </span>

                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.35rem",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: "0.82rem",
                                    }}
                                  >
                                    {p.visita.nombre}
                                  </span>
                                  <div
                                    style={{
                                      width: "26px",
                                      height: "26px",
                                      borderRadius: "999px",
                                      background:
                                        "radial-gradient(circle at 20% 20%, #eff6ff, #60a5fa)",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      fontSize: "0.7rem",
                                      fontWeight: 700,
                                      color: "#1f2937",
                                    }}
                                  >
                                    {p.visita.abreviatura}
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        );
                      })()}
                    </>
                  )}
                </>
              ) : adminSection === "comet" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Búsqueda COMET
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "0.9rem",
                    }}
                  >
                    Busca jugadores o cuerpo técnico por <strong>nombre</strong>{" "}
                    o <strong>número de cédula</strong> (si está registrado en
                    el nombre), y ve a qué equipo y liga pertenecen.
                  </p>

                  <div
                    style={{
                      marginBottom: "0.9rem",
                      display: "flex",
                      gap: "0.5rem",
                    }}
                  >
                    <input
                      type="text"
                      value={cometSearch}
                      onChange={(e) => setCometSearch(e.target.value)}
                      placeholder="Ej. Juan Pérez, 12345678, DT..."
                      style={{
                        flex: 1,
                        padding: "0.55rem 0.7rem",
                        borderRadius: "0.8rem",
                        border: "1px solid rgba(75, 85, 99, 0.9)",
                        backgroundColor: "#020617",
                        color: "#e5e7eb",
                        fontSize: "0.85rem",
                        outline: "none",
                      }}
                    />
                  </div>

                  {(() => {
                    const entries = equipos.flatMap((equipo) => {
                      const liga = ligas.find((l) => l.id === equipo.ligaId);
                      const ligaNombre = liga?.nombre ?? "Sin liga";
                      const jugadores = equipo.jugadores.map((nombre) => ({
                        id: `j-${equipo.id}-${nombre}`,
                        nombre,
                        cargo: "Jugador",
                        equipo: equipo.nombre,
                        liga: ligaNombre,
                      }));
                      const tecnicos = equipo.cuerpoTecnico.map((nombre) => ({
                        id: `ct-${equipo.id}-${nombre}`,
                        nombre,
                        cargo: "Cuerpo técnico",
                        equipo: equipo.nombre,
                        liga: ligaNombre,
                      }));
                      return [...jugadores, ...tecnicos];
                    });

                    const query = cometSearch.trim().toLowerCase();
                    const filtered =
                      query.length === 0
                        ? entries
                        : entries.filter((e) => {
                            const haystack =
                              `${e.nombre} ${e.cargo} ${e.equipo} ${e.liga}`.toLowerCase();
                            return haystack.includes(query);
                          });

                    if (entries.length === 0) {
                      return (
                        <div
                          style={{
                            padding: "0.9rem 0.95rem",
                            borderRadius: "0.85rem",
                            border: "1px dashed rgba(55, 65, 81, 0.9)",
                            fontSize: "0.85rem",
                            color: "#9ca3af",
                          }}
                        >
                          Aún no hay jugadores ni cuerpo técnico registrados en
                          los equipos.
                        </div>
                      );
                    }

                    if (filtered.length === 0) {
                      return (
                        <div
                          style={{
                            padding: "0.9rem 0.95rem",
                            borderRadius: "0.85rem",
                            border: "1px dashed rgba(55, 65, 81, 0.9)",
                            fontSize: "0.85rem",
                            color: "#9ca3af",
                          }}
                        >
                          No se encontraron coincidencias para{" "}
                          <strong>{cometSearch}</strong>.
                        </div>
                      );
                    }

                    return (
                      <div
                        style={{
                          maxHeight: "320px",
                          overflowY: "auto",
                          borderRadius: "0.9rem",
                          border: "1px solid rgba(31,41,55,1)",
                          backgroundColor: "rgba(15,23,42,0.9)",
                        }}
                      >
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontSize: "0.8rem",
                            color: "#e5e7eb",
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Nombre / Cédula
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Cargo
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Equipo
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Liga
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {filtered.map((e, index) => (
                              <tr
                                key={`${e.id}-${index}`}
                                style={{
                                  backgroundColor:
                                    index % 2 === 0
                                      ? "transparent"
                                      : "rgba(15,23,42,0.7)",
                                }}
                              >
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {e.nombre}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    color: "#cbd5f5",
                                  }}
                                >
                                  {e.cargo}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {e.equipo}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    color: "#9ca3af",
                                  }}
                                >
                                  {e.liga}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </>
              ) : adminSection === "jugadores-activos" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Jugadores activos
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "0.9rem",
                    }}
                  >
                    Revisa si los jugadores están habilitados para jugar o si
                    tienen bloqueos por inscripción o sanciones.
                  </p>

                  {(() => {
                    if (jugadoresInscritos.length === 0) {
                      return (
                        <div
                          style={{
                            padding: "0.9rem 0.95rem",
                            borderRadius: "0.85rem",
                            border: "1px dashed rgba(55, 65, 81, 0.9)",
                            fontSize: "0.85rem",
                            color: "#9ca3af",
                          }}
                        >
                          No hay jugadores cargados todavía.
                        </div>
                      );
                    }

                    const registros = jugadoresInscritos.map((j) => ({
                      nombre: j.nombreCompleto,
                      equipo: j.equipo,
                      liga: j.liga,
                      estado: j.pagado ? "Habilitado" : "No habilitado",
                      tipo: j.pagado ? ("ok" as const) : ("bloqueado" as const),
                      motivo: j.pagado
                        ? "Inscripción y pago al día."
                        : "Inscripción pendiente de pago.",
                    }));

                    return (
                      <div
                        style={{
                          maxHeight: "320px",
                          overflowY: "auto",
                          borderRadius: "0.9rem",
                          border: "1px solid rgba(31,41,55,1)",
                          backgroundColor: "rgba(15,23,42,0.9)",
                        }}
                      >
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontSize: "0.8rem",
                            color: "#e5e7eb",
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Jugador
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Equipo
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Liga
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Estado
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Motivo
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {registros.map((r, index) => (
                              <tr
                                key={`${r.nombre}-${r.equipo}-${index}`}
                                style={{
                                  backgroundColor:
                                    index % 2 === 0
                                      ? "transparent"
                                      : "rgba(15,23,42,0.7)",
                                }}
                              >
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {r.nombre}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {r.equipo}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    color: "#9ca3af",
                                  }}
                                >
                                  {r.liga}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  <span
                                    style={{
                                      display: "inline-block",
                                      padding: "0.15rem 0.6rem",
                                      borderRadius: "999px",
                                      fontSize: "0.75rem",
                                      fontWeight: 600,
                                      backgroundColor:
                                        r.tipo === "ok"
                                          ? "rgba(34,197,94,0.2)"
                                          : "rgba(248,113,113,0.2)",
                                      color:
                                        r.tipo === "ok" ? "#bbf7d0" : "#fecaca",
                                      border:
                                        r.tipo === "ok"
                                          ? "1px solid rgba(34,197,94,0.5)"
                                          : "1px solid rgba(248,113,113,0.6)",
                                    }}
                                  >
                                    {r.estado}
                                  </span>
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    fontSize: "0.76rem",
                                    color: "#e5e7eb",
                                  }}
                                >
                                  {r.motivo}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </>
              ) : adminSection === "sanciones" ? (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Sanciones por jugador
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                      marginBottom: "0.9rem",
                    }}
                  >
                    Consulta las amonestaciones de jugadores por liga y equipo:
                    tarjetas amarillas, rojas o deudas de inscripción.
                  </p>

                  {(() => {
                    const registros = equipos
                      .flatMap((equipo) => {
                        const liga = ligas.find((l) => l.id === equipo.ligaId);
                        const ligaNombre = liga?.nombre ?? "Sin liga";

                        return equipo.jugadores.map((nombre, index) => {
                          const mod = index % 3;
                          if (mod === 1) {
                            return {
                              nombre,
                              equipo: equipo.nombre,
                              liga: ligaNombre,
                              tipo: "Tarjeta amarilla",
                              detalle:
                                "Amonestación por acumulación de tarjetas amarillas.",
                            };
                          }
                          if (mod === 2) {
                            return {
                              nombre,
                              equipo: equipo.nombre,
                              liga: ligaNombre,
                              tipo: "Tarjeta roja / inscripción",
                              detalle:
                                "Suspensión por tarjeta roja o inscripción pendiente.",
                            };
                          }
                          return null;
                        });
                      })
                      .filter(
                        (
                          r,
                        ): r is {
                          nombre: string;
                          equipo: string;
                          liga: string;
                          tipo: string;
                          detalle: string;
                        } => r !== null,
                      );

                    if (registros.length === 0) {
                      return (
                        <div
                          style={{
                            padding: "0.9rem 0.95rem",
                            borderRadius: "0.85rem",
                            border: "1px dashed rgba(55, 65, 81, 0.9)",
                            fontSize: "0.85rem",
                            color: "#9ca3af",
                          }}
                        >
                          No hay sanciones registradas en este momento.
                        </div>
                      );
                    }

                    return (
                      <div
                        style={{
                          maxHeight: "320px",
                          overflowY: "auto",
                          borderRadius: "0.9rem",
                          border: "1px solid rgba(31,41,55,1)",
                          backgroundColor: "rgba(15,23,42,0.9)",
                        }}
                      >
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontSize: "0.8rem",
                            color: "#e5e7eb",
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Jugador
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Equipo
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Liga
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Amonestación
                              </th>
                              <th
                                style={{
                                  textAlign: "left",
                                  padding: "0.5rem 0.7rem",
                                  borderBottom: "1px solid rgba(31,41,55,0.9)",
                                  fontWeight: 500,
                                  opacity: 0.85,
                                }}
                              >
                                Detalle
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {registros.map((r, index) => (
                              <tr
                                key={`${r.nombre}-${r.equipo}-${index}`}
                                style={{
                                  backgroundColor:
                                    index % 2 === 0
                                      ? "transparent"
                                      : "rgba(15,23,42,0.7)",
                                }}
                              >
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {r.nombre}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                  }}
                                >
                                  {r.equipo}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    color: "#9ca3af",
                                  }}
                                >
                                  {r.liga}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    color: "#fecaca",
                                    fontWeight: 600,
                                  }}
                                >
                                  {r.tipo}
                                </td>
                                <td
                                  style={{
                                    padding: "0.45rem 0.7rem",
                                    fontSize: "0.76rem",
                                    color: "#e5e7eb",
                                  }}
                                >
                                  {r.detalle}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </>
              ) : (
                <>
                  <h2
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Sección en construcción
                  </h2>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#9ca3af",
                    }}
                  >
                    Más adelante aquí mostraremos el contenido para{" "}
                    <strong>{adminSection}</strong>.
                  </p>
                </>
              )}
            </section>

            <aside
              style={{
                padding: "1.25rem 1.3rem 1rem",
                borderRadius: "1rem",
                background:
                  "radial-gradient(circle at top, rgba(30,64,175,0.9), rgba(15,23,42,1))",
                border: "1px solid rgba(30, 64, 175, 0.9)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    marginBottom: "0.25rem",
                  }}
                >
                  Panel general
                </h3>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#e5e7eb",
                    opacity: 0.85,
                    marginBottom: "0.9rem",
                  }}
                >
                  Cambia entre próxima fecha, resultados y tabla.
                </p>

                {adminSummaryPanel === 0 && (
                  <div
                    style={{
                      padding: "0.7rem 0.75rem",
                      borderRadius: "0.85rem",
                      backgroundColor: "rgba(15, 23, 42, 0.85)",
                      border: "1px solid rgba(30, 64, 175, 0.7)",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        marginBottom: "0.35rem",
                      }}
                    >
                      Próxima fecha
                    </h4>
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "#cbd5f5",
                        marginBottom: "0.5rem",
                      }}
                    >
                      Jornada 3 · Sábado 18:00 hs
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.45rem",
                      }}
                    >
                      {["ATL", "UNI", "RIV", "BOC"].map((abbr) => (
                        <div
                          key={abbr}
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "999px",
                            background:
                              "radial-gradient(circle at 20% 20%, #eff6ff, #60a5fa)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: "#1f2937",
                          }}
                        >
                          {abbr}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminSummaryPanel === 1 && (
                  <div
                    style={{
                      padding: "0.7rem 0.75rem",
                      borderRadius: "0.85rem",
                      backgroundColor: "rgba(15, 23, 42, 0.8)",
                      border: "1px solid rgba(37, 99, 235, 0.4)",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        marginBottom: "0.35rem",
                      }}
                    >
                      Resultados recientes
                    </h4>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        fontSize: "0.78rem",
                        color: "#e5e7eb",
                      }}
                    >
                      <li
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "0.25rem",
                        }}
                      >
                        <span>Atlético vs Unión</span>
                        <strong>2 - 1</strong>
                      </li>
                      <li
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "0.25rem",
                        }}
                      >
                        <span>River vs Boca</span>
                        <strong>1 - 1</strong>
                      </li>
                      <li
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Central vs Newell&apos;s</span>
                        <strong>0 - 3</strong>
                      </li>
                    </ul>
                  </div>
                )}

                {adminSummaryPanel === 2 && (
                  <div
                    style={{
                      padding: "0.7rem 0.75rem",
                      borderRadius: "0.85rem",
                      backgroundColor: "rgba(15, 23, 42, 0.8)",
                      border: "1px solid rgba(59, 130, 246, 0.4)",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        marginBottom: "0.35rem",
                      }}
                    >
                      Tabla de posiciones
                    </h4>
                    <table
                      style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: "0.75rem",
                        color: "#e5e7eb",
                      }}
                    >
                      <thead>
                        <tr>
                          <th
                            style={{
                              textAlign: "left",
                              paddingBottom: "0.25rem",
                              fontWeight: 500,
                              opacity: 0.8,
                            }}
                          >
                            Equipo
                          </th>
                          <th
                            style={{
                              textAlign: "right",
                              paddingBottom: "0.25rem",
                              fontWeight: 500,
                              opacity: 0.8,
                            }}
                          >
                            Pts
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { nombre: "Atlético", pts: 7 },
                          { nombre: "Boca", pts: 5 },
                          { nombre: "River", pts: 4 },
                        ].map((row) => (
                          <tr key={row.nombre}>
                            <td
                              style={{
                                padding: "0.1rem 0",
                              }}
                            >
                              {row.nombre}
                            </td>
                            <td
                              style={{
                                padding: "0.1rem 0",
                                textAlign: "right",
                              }}
                            >
                              {row.pts}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "0.4rem",
                  marginTop: "0.6rem",
                }}
              >
                {[0, 1, 2].map((index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setAdminSummaryPanel(index as 0 | 1 | 2)}
                    style={{
                      width: index === adminSummaryPanel ? "12px" : "8px",
                      height: index === adminSummaryPanel ? "12px" : "8px",
                      borderRadius: "999px",
                      border: "none",
                      backgroundColor:
                        index === adminSummaryPanel
                          ? "#f9fafb"
                          : "rgba(191, 219, 254, 0.6)",
                      opacity: index === adminSummaryPanel ? 1 : 0.8,
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </aside>
          </section>
        </main>
      </div>
    );
  }

  // Vista de usuario (no admin)
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#020617",
        backgroundImage: 'url("/logo chalosport.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#e5e7eb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <header
        style={{
          padding: "0.85rem 1.75rem",
          borderBottom: "1px solid rgba(31, 41, 55, 1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(90deg, rgba(15,23,42,0.98), rgba(22, 101, 52, 0.9))",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "999px",
              background:
                "radial-gradient(circle at 20% 20%, #4ade80, #22c55e, #14532d)",
            }}
          />
          <div>
            <div
              style={{
                fontSize: "0.95rem",
                fontWeight: 600,
              }}
            >
              Mis torneos
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "#bbf7d0",
                opacity: 0.9,
              }}
            >
              Vista de participante
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setAuthRole("none");
            setPassword("");
          }}
          style={{
            borderRadius: "999px",
            border: "1px solid rgba(74, 222, 128, 0.6)",
            padding: "0.35rem 0.9rem",
            background: "rgba(15, 23, 42, 0.85)",
            color: "#e5e7eb",
            fontSize: "0.8rem",
            cursor: "pointer",
          }}
        >
          Cerrar sesión
        </button>
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          padding: isMobile ? "1rem 1.1rem 1.25rem" : "1.5rem 1.75rem 2rem",
          gap: isMobile ? "1rem" : "1.5rem",
        }}
      >
        {/* Menú lateral usuario */}
        <nav
          style={{
            width: isMobile ? "100%" : "220px",
            borderRadius: "1rem",
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(17,24,39,0.96))",
            border: "1px solid rgba(31, 41, 55, 1)",
            padding: "1rem 0.75rem",
            boxSizing: "border-box",
          }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#6b7280",
              padding: "0 0.5rem 0.75rem",
            }}
          >
            Menú
          </p>
          {[
            { key: "inicio", label: "Inicio" },
            { key: "mi-equipo", label: "Mi equipo" },
            { key: "mis-partidos", label: "Mis partidos" },
            { key: "tabla-posiciones", label: "Tabla de posiciones" },
            { key: "goleadores", label: "Goleadores" },
            { key: "galeria", label: "Galería" },
            { key: "inscribir-jugadores", label: "Inscribir jugadores" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() =>
                setUserSection(
                  item.key as
                    | "mi-equipo"
                    | "mis-partidos"
                    | "tabla-posiciones"
                    | "goleadores"
                    | "galeria"
                    | "inscribir-jugadores",
                )
              }
              style={{
                width: "100%",
                textAlign: "left",
                border:
                  userSection === item.key
                    ? "1px solid rgba(34,197,94,0.9)"
                    : "1px solid transparent",
                background:
                  userSection === item.key
                    ? "linear-gradient(135deg, rgba(34,197,94,0.85), rgba(22,163,74,0.95))"
                    : "none",
                color: userSection === item.key ? "#f9fafb" : "#e5e7eb",
                fontSize: "0.85rem",
                padding: "0.5rem 0.6rem",
                borderRadius: "0.6rem",
                cursor: "pointer",
                marginBottom: "0.25rem",
                transition: "background 150ms ease",
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Contenido usuario */}
        <section
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : "minmax(0, 2fr) minmax(0, 1fr)",
            gap: "1.5rem",
          }}
        >
          <section
            style={{
              padding: "1.25rem 1.3rem",
              borderRadius: "1rem",
              background:
                "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(17,24,39,0.96))",
              border: "1px solid rgba(31, 41, 55, 1)",
            }}
          >
            {(() => {
              const equipoUsuario = equipos[0];
              const ligaEquipo = equipoUsuario
                ? ligas.find((l) => l.id === equipoUsuario.ligaId)
                : undefined;

              if (userSection === "inicio") {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Inicio
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Bienvenido a <strong>App Torneos</strong>. Aquí puedes
                      consultar toda la información relacionada con tu equipo,
                      partidos y ligas en las que participas.
                    </p>
                    <ul
                      style={{
                        fontSize: "0.85rem",
                        color: "#e5e7eb",
                        paddingLeft: "1.1rem",
                      }}
                    >
                      <li>
                        Ve a <strong>Mi equipo</strong> para ver el resumen de
                        tu plantel.
                      </li>
                      <li>
                        Usa <strong>Mis partidos</strong> para seguir el
                        calendario de encuentros.
                      </li>
                      <li>
                        Desde <strong>Inscribir jugadores</strong> puedes
                        registrar nuevos jugadores y obtener su carnet digital.
                      </li>
                    </ul>
                  </>
                );
              }

              if (userSection === "mi-equipo" && equipoUsuario) {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Mi equipo
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "0.9rem",
                      }}
                    >
                      Resumen del equipo al que perteneces.
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        marginBottom: "0.8rem",
                      }}
                    >
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "999px",
                          background:
                            "radial-gradient(circle at 20% 20%, #bbf7d0, #22c55e)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          color: "#022c22",
                        }}
                      >
                        {equipoUsuario.abreviatura}
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: "0.95rem",
                            fontWeight: 600,
                          }}
                        >
                          {equipoUsuario.nombre}
                        </div>
                        <div
                          style={{
                            fontSize: "0.78rem",
                            color: "#9ca3af",
                          }}
                        >
                          Liga: {ligaEquipo?.nombre ?? "Sin liga"}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "#9ca3af",
                      }}
                    >
                      Jugadores registrados:{" "}
                      <strong>{equipoUsuario.jugadores.length}</strong>
                      <br />
                      Miembros de cuerpo técnico:{" "}
                      <strong>{equipoUsuario.cuerpoTecnico.length}</strong>
                    </div>
                  </>
                );
              }

              if (userSection === "mis-partidos") {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Mis partidos
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Aquí verás tus próximos y últimos partidos cuando
                      conectemos el fixture real.
                    </p>
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      Por ahora no hay partidos asignados a tu equipo.
                    </div>
                  </>
                );
              }

              if (userSection === "tabla-posiciones") {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Tabla de posiciones
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Resumen de la tabla de tu liga. En el futuro se llenará
                      con los resultados reales.
                    </p>
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      Tabla aún no disponible. Se generará a partir de los
                      resultados oficiales.
                    </div>
                  </>
                );
              }

              if (userSection === "goleadores") {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Goleadores
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Aquí aparecerá el ranking de goleadores de tu liga.
                    </p>
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      Aún no se han registrado goles. Cuando carguemos los
                      partidos, verás aquí el top de goleadores.
                    </div>
                  </>
                );
              }

              if (userSection === "galeria") {
                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Galería
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Espacio para fotos y recuerdos de tus partidos.
                    </p>
                    <div
                      style={{
                        padding: "0.9rem 0.95rem",
                        borderRadius: "0.85rem",
                        border: "1px dashed rgba(55, 65, 81, 0.9)",
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                      }}
                    >
                      Próximamente podrás subir fotos y ver galerías de tu
                      equipo.
                    </div>
                  </>
                );
              }

              if (userSection === "inscribir-jugadores") {
                const equiposDeLigaInscripcion =
                  ligaInscripcionId != null
                    ? equipos.filter((e) => e.ligaId === ligaInscripcionId)
                    : [];

                return (
                  <>
                    <h2
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Inscribir jugadores
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#9ca3af",
                        marginBottom: "1rem",
                      }}
                    >
                      Elige la liga y el equipo, luego completa los datos del
                      jugador.
                    </p>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.currentTarget;
                        const data = new FormData(form);
                        const nombre = String(
                          data.get("nuevo-jugador-nombre") || "",
                        ).trim();
                        const apellido = String(
                          data.get("nuevo-jugador-apellido") || "",
                        ).trim();
                        const documento = String(
                          data.get("nuevo-jugador-documento") || "",
                        ).trim();
                        const fechaNacimiento = String(
                          data.get("nuevo-jugador-fecha") || "",
                        ).trim();
                        const posicion = String(
                          data.get("nuevo-jugador-posicion") || "",
                        ).trim();
                        const eps = String(
                          data.get("nuevo-jugador-eps") || "",
                        ).trim();
                        const pagoMetodo = String(
                          data.get("nuevo-jugador-pago") || "",
                        ).trim();
                        const fotoFile = data.get(
                          "nuevo-jugador-foto",
                        ) as File | null;

                        if (
                          !nombre ||
                          !apellido ||
                          !documento ||
                          !fechaNacimiento ||
                          !posicion ||
                          !eps ||
                          !pagoMetodo ||
                          !fotoFile
                        ) {
                          return;
                        }

                        const equipoSel =
                          equipoInscripcionId != null
                            ? equipos.find(
                                (eq) => eq.id === equipoInscripcionId,
                              )
                            : equipos[0];
                        const ligaSel = equipoSel
                          ? ligas.find((l) => l.id === equipoSel.ligaId)
                          : null;
                        if (!equipoSel) {
                          alert(
                            "Elige una liga y un equipo antes de inscribir.",
                          );
                          return;
                        }

                        const nombreCompleto = `${nombre} ${apellido}`;

                        const nuevoId =
                          jugadoresInscritos.length > 0
                            ? Math.max(...jugadoresInscritos.map((j) => j.id)) +
                              1
                            : 1;

                        const fotoUrl =
                          fotoFile && fotoFile instanceof File
                            ? URL.createObjectURL(fotoFile)
                            : undefined;

                        setJugadoresInscritos((prev) => [
                          ...prev,
                          {
                            id: nuevoId,
                            nombreCompleto,
                            documento,
                            fechaNacimiento,
                            posicion,
                            eps,
                            pagoMetodo,
                            pagado: true,
                            equipo: equipoSel.nombre,
                            liga: ligaSel?.nombre ?? "Sin liga",
                            fotoUrl,
                          },
                        ]);

                        setEquipos((prev) =>
                          prev.map((eq) =>
                            eq.id === equipoSel.id
                              ? {
                                  ...eq,
                                  jugadores: [...eq.jugadores, nombreCompleto],
                                }
                              : eq,
                          ),
                        );

                        setJugadorCarnetId(nuevoId);
                        form.reset();
                        alert("Jugador inscrito y pago registrado (simulado).");
                      }}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.75rem",
                        maxWidth: "420px",
                      }}
                    >
                      <div>
                        <label
                          htmlFor="inscripcion-liga"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Liga
                        </label>
                        <select
                          id="inscripcion-liga"
                          value={ligaInscripcionId ?? ""}
                          onChange={(e) => {
                            const id = e.target.value
                              ? Number(e.target.value)
                              : null;
                            setLigaInscripcionId(id);
                            if (id != null) {
                              const primeros = equipos.filter(
                                (eq) => eq.ligaId === id,
                              );
                              setEquipoInscripcionId(primeros[0]?.id ?? null);
                            } else {
                              setEquipoInscripcionId(null);
                            }
                          }}
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        >
                          <option value="">Selecciona una liga</option>
                          {ligas.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="inscripcion-equipo"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Equipo
                        </label>
                        <select
                          id="inscripcion-equipo"
                          value={equipoInscripcionId ?? ""}
                          onChange={(e) => {
                            const id = e.target.value
                              ? Number(e.target.value)
                              : null;
                            setEquipoInscripcionId(id);
                          }}
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        >
                          <option value="">Selecciona un equipo</option>
                          {equiposDeLigaInscripcion.map((eq) => (
                            <option key={eq.id} value={eq.id}>
                              {eq.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-nombre"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Nombre completo
                        </label>
                        <input
                          id="nuevo-jugador-nombre"
                          name="nuevo-jugador-nombre"
                          type="text"
                          required
                          placeholder="Ej. Juan Pérez"
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-apellido"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Apellido
                        </label>
                        <input
                          id="nuevo-jugador-apellido"
                          name="nuevo-jugador-apellido"
                          type="text"
                          required
                          placeholder="Ej. Gómez"
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-documento"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Número de documento
                        </label>
                        <input
                          id="nuevo-jugador-documento"
                          name="nuevo-jugador-documento"
                          type="text"
                          required
                          placeholder="Ej. 1234567890"
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-fecha"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Fecha de nacimiento
                        </label>
                        <input
                          id="nuevo-jugador-fecha"
                          name="nuevo-jugador-fecha"
                          type="date"
                          required
                          style={{
                            width: "100%",
                            padding: "0.5rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-posicion"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Posición
                        </label>
                        <input
                          id="nuevo-jugador-posicion"
                          name="nuevo-jugador-posicion"
                          type="text"
                          required
                          placeholder="Ej. Delantero, Arquero..."
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-eps"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          EPS
                        </label>
                        <input
                          id="nuevo-jugador-eps"
                          name="nuevo-jugador-eps"
                          type="text"
                          required
                          placeholder="Ej. Sanitas, Sura..."
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-foto"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Foto del jugador
                        </label>
                        <input
                          id="nuevo-jugador-foto"
                          name="nuevo-jugador-foto"
                          type="file"
                          accept="image/*"
                          required
                          style={{
                            width: "100%",
                            fontSize: "0.85rem",
                            color: "#e5e7eb",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nuevo-jugador-pago"
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            marginBottom: "0.35rem",
                            color: "#e5e7eb",
                          }}
                        >
                          Método de pago
                        </label>
                        <select
                          id="nuevo-jugador-pago"
                          name="nuevo-jugador-pago"
                          defaultValue=""
                          required
                          style={{
                            width: "100%",
                            padding: "0.6rem 0.7rem",
                            borderRadius: "0.75rem",
                            border: "1px solid rgba(75, 85, 99, 0.9)",
                            backgroundColor: "#020617",
                            color: "#e5e7eb",
                            fontSize: "0.9rem",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                        >
                          <option value="" disabled>
                            Selecciona un método
                          </option>
                          <option value="PSE">PSE</option>
                          <option value="Nequi">Nequi</option>
                          <option value="Daviplata">Daviplata</option>
                          <option value="Bancolombia">Bancolombia</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        style={{
                          alignSelf: "flex-end",
                          padding: "0.55rem 1.1rem",
                          borderRadius: "0.8rem",
                          border: "none",
                          background:
                            "linear-gradient(135deg, #22c55e, #16a34a)",
                          color: "#f9fafb",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          cursor: "pointer",
                        }}
                      >
                        Pagar e inscribir jugador
                      </button>
                    </form>

                    {jugadoresInscritos.length > 0 && (
                      <div
                        style={{
                          marginTop: "1.25rem",
                          maxWidth: "420px",
                        }}
                      >
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "#bbf7d0",
                            marginBottom: "0.4rem",
                          }}
                        >
                          Carnet digital (último inscrito)
                        </p>
                        {(() => {
                          const jugador =
                            jugadoresInscritos.find(
                              (j) => j.id === jugadorCarnetId,
                            ) ??
                            jugadoresInscritos[jugadoresInscritos.length - 1];
                          if (!jugador) return null;
                          return (
                            <>
                              <div
                                ref={carnetRef}
                                style={{
                                  borderRadius: "1rem",
                                  border: "1px solid rgba(34,197,94,0.6)",
                                  background:
                                    "linear-gradient(145deg, rgba(6,78,59,0.98), rgba(15,23,42,0.96))",
                                  padding: "0.8rem 0.9rem",
                                  display: "grid",
                                  gridTemplateColumns: "auto minmax(0, 1fr)",
                                  gap: "0.75rem",
                                  alignItems: "center",
                                }}
                              >
                                {/* Foto */}
                                <div
                                  style={{
                                    width: "70px",
                                    height: "90px",
                                    borderRadius: "0.6rem",
                                    overflow: "hidden",
                                    background:
                                      "linear-gradient(135deg, #083344, #0f766e)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  {jugador.fotoUrl ? (
                                    <img
                                      src={jugador.fotoUrl}
                                      alt={`Foto de ${jugador.nombreCompleto}`}
                                      style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                      }}
                                    />
                                  ) : (
                                    <span
                                      style={{
                                        color: "#e5e7eb",
                                        fontSize: "0.7rem",
                                        textAlign: "center",
                                        padding: "0.3rem",
                                      }}
                                    >
                                      Foto jugador
                                    </span>
                                  )}
                                </div>

                                {/* Datos */}
                                <div>
                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                      marginBottom: "0.35rem",
                                    }}
                                  >
                                    <div>
                                      <div
                                        style={{
                                          fontSize: "0.9rem",
                                          fontWeight: 600,
                                        }}
                                      >
                                        {jugador.nombreCompleto}
                                      </div>
                                      <div
                                        style={{
                                          fontSize: "0.75rem",
                                          color: "#a7f3d0",
                                        }}
                                      >
                                        {jugador.posicion}
                                      </div>
                                    </div>
                                    <span
                                      style={{
                                        fontSize: "0.7rem",
                                        padding: "0.2rem 0.6rem",
                                        borderRadius: "999px",
                                        border: "1px solid rgba(34,197,94,0.8)",
                                        color: "#bbf7d0",
                                      }}
                                    >
                                      Activo
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.73rem",
                                      color: "#d1fae5",
                                      marginBottom: "0.35rem",
                                    }}
                                  >
                                    Doc: {jugador.documento}
                                    <br />
                                    Nac.: {jugador.fechaNacimiento}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.73rem",
                                      color: "#d1fae5",
                                    }}
                                  >
                                    Equipo: {jugador.equipo}
                                    <br />
                                    Liga: {jugador.liga}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!carnetRef.current) return;
                                  const carnetHtml =
                                    carnetRef.current.outerHTML;
                                  const printWindow = window.open(
                                    "",
                                    "_blank",
                                    "width=420,height=640",
                                  );
                                  if (!printWindow) return;
                                  printWindow.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Carnet jugador</title>
    <style>
      body {
        margin: 0;
        padding: 1rem;
        background: #020617;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      }
    </style>
  </head>
  <body>
    ${carnetHtml}
  </body>
</html>`);
                                  printWindow.document.close();
                                  printWindow.focus();
                                  printWindow.print();
                                }}
                                style={{
                                  marginTop: "0.4rem",
                                  padding: "0.4rem 0.8rem",
                                  borderRadius: "0.8rem",
                                  border: "none",
                                  background:
                                    "linear-gradient(135deg, #22c55e, #16a34a)",
                                  color: "#f9fafb",
                                  fontSize: "0.8rem",
                                  fontWeight: 600,
                                  cursor: "pointer",
                                }}
                              >
                                Descargar / imprimir carnet
                              </button>
                            </>
                          );
                        })()}
                      </div>
                    )}
                  </>
                );
              }

              return null;
            })()}
          </section>

          <aside
            style={{
              padding: "1.25rem 1.3rem 1rem",
              borderRadius: "1rem",
              background:
                "radial-gradient(circle at top, rgba(22,163,74,0.9), rgba(15,23,42,1))",
              border: "1px solid rgba(22, 163, 74, 0.9)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  marginBottom: "0.25rem",
                }}
              >
                Resumen de liga
              </h3>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#e5e7eb",
                  opacity: 0.85,
                  marginBottom: "0.9rem",
                }}
              >
                Cambia entre próxima fecha, resultados y tabla, igual que en el
                panel de administrador.
              </p>

              {adminSummaryPanel === 0 && (
                <div
                  style={{
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.85rem",
                    backgroundColor: "rgba(15, 23, 42, 0.85)",
                    border: "1px solid rgba(22, 163, 74, 0.7)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: "0.35rem",
                    }}
                  >
                    Próxima fecha
                  </h4>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      color: "#bbf7d0",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Jornada 3 · Sábado 18:00 hs
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.45rem",
                    }}
                  >
                    {["ATL", "UNI", "RIV", "BOC"].map((abbr) => (
                      <div
                        key={abbr}
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "999px",
                          background:
                            "radial-gradient(circle at 20% 20%, #bbf7d0, #22c55e)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#022c22",
                        }}
                      >
                        {abbr}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminSummaryPanel === 1 && (
                <div
                  style={{
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.85rem",
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1px solid rgba(34, 197, 94, 0.4)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: "0.35rem",
                    }}
                  >
                    Resultados recientes
                  </h4>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      fontSize: "0.78rem",
                      color: "#e5e7eb",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "0.25rem",
                      }}
                    >
                      <span>Atlético vs Unión</span>
                      <strong>2 - 1</strong>
                    </li>
                    <li
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "0.25rem",
                      }}
                    >
                      <span>River vs Boca</span>
                      <strong>1 - 1</strong>
                    </li>
                    <li
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>Central vs Newell&apos;s</span>
                      <strong>0 - 3</strong>
                    </li>
                  </ul>
                </div>
              )}

              {adminSummaryPanel === 2 && (
                <div
                  style={{
                    padding: "0.7rem 0.75rem",
                    borderRadius: "0.85rem",
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1px solid rgba(74, 222, 128, 0.5)",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      marginBottom: "0.35rem",
                    }}
                  >
                    Tabla de posiciones
                  </h4>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "0.75rem",
                      color: "#e5e7eb",
                    }}
                  >
                    <thead>
                      <tr>
                        <th
                          style={{
                            textAlign: "left",
                            paddingBottom: "0.25rem",
                            fontWeight: 500,
                            opacity: 0.8,
                          }}
                        >
                          Equipo
                        </th>
                        <th
                          style={{
                            textAlign: "right",
                            paddingBottom: "0.25rem",
                            fontWeight: 500,
                            opacity: 0.8,
                          }}
                        >
                          Pts
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { nombre: "Atlético", pts: 7 },
                        { nombre: "Boca", pts: 5 },
                        { nombre: "River", pts: 4 },
                      ].map((row) => (
                        <tr key={row.nombre}>
                          <td
                            style={{
                              padding: "0.1rem 0",
                            }}
                          >
                            {row.nombre}
                          </td>
                          <td
                            style={{
                              padding: "0.1rem 0",
                              textAlign: "right",
                            }}
                          >
                            {row.pts}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.4rem",
                marginTop: "0.6rem",
              }}
            >
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setAdminSummaryPanel(index as 0 | 1 | 2)}
                  style={{
                    width: index === adminSummaryPanel ? "12px" : "8px",
                    height: index === adminSummaryPanel ? "12px" : "8px",
                    borderRadius: "999px",
                    border: "none",
                    backgroundColor:
                      index === adminSummaryPanel
                        ? "#f9fafb"
                        : "rgba(187, 247, 208, 0.7)",
                    opacity: index === adminSummaryPanel ? 1 : 0.8,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
